import { DEFAULT_CACHE_TTL_MS, readLocalCache, writeLocalCache } from '@/lib/local-cache';
import {
    applyWebsiteCourseThumbnails,
    getCourseThumbnailPoolSnapshot,
    loadCourseThumbnailPool,
} from '@/lib/course-thumbnails';

const CACHE_KEY = 'alq:website-courses';
const SESSION_CACHE_KEY = 'alq:website-courses-session';
const STATIC_COURSES_URL = '/courses.json';

/** @typedef {{ id: string, title: string, display_thumbnail_url?: string | null }} WebsiteCourse */

/** @param {unknown[]} published */
export function pickWebsiteCourses(published) {
    if (!Array.isArray(published)) {
        return [];
    }

    const flagged = published.filter((course) => course && course.show_on_website);
    const source = flagged.length > 0 ? flagged : published;
    return source.map((course) => ({
        id: course.id,
        title: course.title,
        thumbnail_url: course.thumbnail_url ?? null,
    }));
}

function setRuntimeCourses(courses) {
    window.__alqRuntimeCache = window.__alqRuntimeCache ?? { images: new Set() };
    window.__alqRuntimeCache.courses = courses;
}

function parseCoursePayload(data) {
    if (Array.isArray(data)) {
        return data;
    }
    if (data?.courses && Array.isArray(data.courses)) {
        return data.courses;
    }
    return [];
}

async function parseJsonResponse(response) {
    const text = await response.text();
    if (!text || text.trimStart().startsWith('<')) {
        throw new Error('Received HTML instead of course data');
    }
    return JSON.parse(text);
}

function readSessionCourses() {
    try {
        const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed?.data) || parsed.data.length === 0) return null;
        if (Date.now() - (parsed.cachedAt ?? 0) > DEFAULT_CACHE_TTL_MS) return null;
        return parsed.data;
    } catch {
        return null;
    }
}

function writeSessionCourses(courses) {
    try {
        sessionStorage.setItem(
            SESSION_CACHE_KEY,
            JSON.stringify({ data: courses, cachedAt: Date.now() }),
        );
    } catch {
        /* ignore quota errors */
    }
}

function withDisplayThumbnails(courses) {
    const pool = getCourseThumbnailPoolSnapshot();
    if (!pool || Object.keys(pool).length === 0) return courses;
    return applyWebsiteCourseThumbnails(courses, pool);
}

/** @returns {WebsiteCourse[] | null} */
export function getWebsiteCoursesSnapshot() {
    if (window.__alqRuntimeCache?.courses?.length) {
        return window.__alqRuntimeCache.courses;
    }

    const sessionCached = readSessionCourses();
    if (sessionCached?.length) {
        const decorated = withDisplayThumbnails(sessionCached);
        setRuntimeCourses(decorated);
        return decorated;
    }

    const cached = readLocalCache(CACHE_KEY, DEFAULT_CACHE_TTL_MS);
    if (cached?.data?.length) {
        const decorated = withDisplayThumbnails(cached.data);
        setRuntimeCourses(decorated);
        return decorated;
    }

    return null;
}

export function readWebsiteCoursesCache() {
    const sessionCached = readSessionCourses();
    if (sessionCached?.length) {
        return { data: sessionCached, stale: false };
    }
    return readLocalCache(CACHE_KEY, DEFAULT_CACHE_TTL_MS);
}

/** Load from static CDN snapshot (baked at build time). */
async function fetchFromStatic() {
    const response = await fetch(STATIC_COURSES_URL, {
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Static courses unavailable (${response.status})`);
    }

    const data = await parseJsonResponse(response);
    return parseCoursePayload(data);
}

/** Background revalidation via serverless proxy. */
async function fetchFromProxy() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
        const response = await fetch('/api/lms-courses', {
            method: 'GET',
            headers: { Accept: 'application/json' },
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`Failed to load courses (${response.status})`);
        }

        const data = await parseJsonResponse(response);
        return parseCoursePayload(data);
    } finally {
        clearTimeout(timer);
    }
}

const preloadImage = (src) =>
    new Promise((resolve) => {
        if (!src) {
            resolve(false);
            return;
        }

        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });

/** @param {WebsiteCourse[]} courses */
function preloadCourseThumbnails(courses) {
    const urls = courses.map((course) => course.display_thumbnail_url).filter(Boolean).slice(0, 3);
    if (!urls.length) return;

    window.__alqRuntimeCache = window.__alqRuntimeCache ?? { images: new Set() };

    void Promise.all(
        urls.map(async (src) => {
            const ok = await preloadImage(src);
            if (ok) {
                window.__alqRuntimeCache.images.add(src);
            }
        }),
    );
}

async function decorateCourses(courses) {
    const pool = await loadCourseThumbnailPool();
    return applyWebsiteCourseThumbnails(courses, pool);
}

function persistCourses(rawCourses, decorated) {
    writeLocalCache(CACHE_KEY, rawCourses);
    writeSessionCourses(rawCourses);
    setRuntimeCourses(decorated);
}

/**
 * Load website courses: static CDN first, then API revalidation.
 * @param {{ silent?: boolean }} [options]
 * @returns {Promise<WebsiteCourse[]>}
 */
export async function loadWebsiteCourses(options = {}) {
    const silent = options.silent ?? false;
    const cached = readWebsiteCoursesCache();

    if (cached && !silent) {
        setRuntimeCourses(withDisplayThumbnails(cached.data));
    }

    try {
        const staticCourses = await fetchFromStatic();
        if (staticCourses.length > 0) {
            const decorated = await decorateCourses(staticCourses);
            persistCourses(staticCourses, decorated);

            if (!silent) {
                void fetchFromProxy()
                    .then(async (fresh) => {
                        if (fresh.length > 0) {
                            const next = await decorateCourses(fresh);
                            persistCourses(fresh, next);
                        }
                    })
                    .catch(() => undefined);
            }

            return decorated;
        }
    } catch (_) {
        /* fall through */
    }

    try {
        const courses = await fetchFromProxy();
        const decorated = await decorateCourses(courses);
        persistCourses(courses, decorated);
        return decorated;
    } catch (err) {
        if (cached?.data?.length) {
            const decorated = withDisplayThumbnails(cached.data);
            setRuntimeCourses(decorated);
            return decorated;
        }
        throw err;
    }
}

/** Preload during the startup loading screen. */
export async function preloadWebsiteCourses() {
    await loadCourseThumbnailPool();

    const snapshot = getWebsiteCoursesSnapshot();
    if (snapshot?.length) {
        const decorated = withDisplayThumbnails(
            readSessionCourses() ?? snapshot.map(({ id, title, thumbnail_url }) => ({ id, title, thumbnail_url })),
        );
        setRuntimeCourses(decorated);
        preloadCourseThumbnails(decorated);
        if (!readWebsiteCoursesCache()?.stale) {
            return decorated;
        }
        void loadWebsiteCourses({ silent: true }).catch(() => undefined);
        return decorated;
    }

    const cached = readWebsiteCoursesCache();
    if (cached?.data?.length) {
        const decorated = withDisplayThumbnails(cached.data);
        setRuntimeCourses(decorated);
        preloadCourseThumbnails(decorated);
        if (!cached.stale) {
            return decorated;
        }
    }

    const courses = await loadWebsiteCourses({ silent: Boolean(cached) });
    preloadCourseThumbnails(courses);
    return courses;
}
