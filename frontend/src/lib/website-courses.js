import { DEFAULT_CACHE_TTL_MS, readLocalCache, writeLocalCache } from '@/lib/local-cache';
import {
    applyWebsiteCourseThumbnails,
    getCourseThumbnailPoolSnapshot,
    loadCourseThumbnailPool,
} from '@/lib/course-thumbnails';

const CACHE_KEY = 'alq:website-courses';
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

function withDisplayThumbnails(courses) {
    const pool = getCourseThumbnailPoolSnapshot();
    if (!pool?.length) return courses;
    return applyWebsiteCourseThumbnails(courses, pool);
}

/** @returns {WebsiteCourse[] | null} */
export function getWebsiteCoursesSnapshot() {
    if (window.__alqRuntimeCache?.courses?.length) {
        return window.__alqRuntimeCache.courses;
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
async function preloadCourseThumbnails(courses) {
    const urls = courses.map((course) => course.display_thumbnail_url).filter(Boolean);
    if (!urls.length) return;

    window.__alqRuntimeCache = window.__alqRuntimeCache ?? { images: new Set() };

    await Promise.all(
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

    // 1. Try static CDN snapshot (instant, no serverless)
    try {
        const staticCourses = await fetchFromStatic();
        if (staticCourses.length > 0) {
            const decorated = await decorateCourses(staticCourses);
            writeLocalCache(CACHE_KEY, staticCourses);
            setRuntimeCourses(decorated);

            // Revalidate in background without blocking UI
            if (!silent) {
                void fetchFromProxy()
                    .then(async (fresh) => {
                        if (fresh.length > 0) {
                            writeLocalCache(CACHE_KEY, fresh);
                            setRuntimeCourses(await decorateCourses(fresh));
                        }
                    })
                    .catch(() => undefined);
            }

            return decorated;
        }
    } catch (_) {
        // Fall through to proxy
    }

    // 2. Fallback to API proxy
    try {
        const courses = await fetchFromProxy();
        const decorated = await decorateCourses(courses);
        writeLocalCache(CACHE_KEY, courses);
        setRuntimeCourses(decorated);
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

    const cached = readWebsiteCoursesCache();

    if (cached && !cached.stale) {
        setRuntimeCourses(cached.data);
        await preloadCourseThumbnails(cached.data);
        return cached.data;
    }

    const courses = await loadWebsiteCourses({ silent: Boolean(cached) });
    await preloadCourseThumbnails(courses);

    if (cached?.stale) {
        void loadWebsiteCourses({ silent: true }).catch(() => undefined);
    }

    return courses;
}
