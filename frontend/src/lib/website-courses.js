import { DEFAULT_CACHE_TTL_MS, readLocalCache, writeLocalCache } from '@/lib/local-cache';

const CACHE_KEY = 'alq:website-courses';

/** @typedef {{ id: string, title: string, thumbnail_url?: string | null }} WebsiteCourse */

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

/** @returns {WebsiteCourse[] | null} */
export function getWebsiteCoursesSnapshot() {
    if (window.__alqRuntimeCache?.courses?.length) {
        return window.__alqRuntimeCache.courses;
    }

    const cached = readLocalCache(CACHE_KEY, DEFAULT_CACHE_TTL_MS);
    if (cached?.data?.length) {
        setRuntimeCourses(cached.data);
        return cached.data;
    }

    return null;
}

export function readWebsiteCoursesCache() {
    return readLocalCache(CACHE_KEY, DEFAULT_CACHE_TTL_MS);
}

async function fetchFromProxy() {
    const response = await fetch('/api/lms-courses', {
        method: 'GET',
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Failed to load courses (${response.status})`);
    }

    const text = await response.text();

    // Guard against HTML responses (e.g. from misconfigured SPA fallback)
    if (!text || text.trimStart().startsWith('<')) {
        throw new Error('Received HTML instead of course data');
    }

    const data = JSON.parse(text);
    if (Array.isArray(data)) {
        return data;
    }

    if (data && data.courses && Array.isArray(data.courses)) {
        return data.courses;
    }

    if (data?.error) {
        throw new Error(String(data.error));
    }

    return [];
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
    const urls = courses.map((course) => course.thumbnail_url).filter(Boolean);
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

/**
 * Load website courses through the same-origin proxy (never calls the LMS API from the browser).
 * @param {{ silent?: boolean }} [options]
 * @returns {Promise<WebsiteCourse[]>}
 */
export async function loadWebsiteCourses(options = {}) {
    const silent = options.silent ?? false;
    const cached = readWebsiteCoursesCache();

    if (cached && !silent) {
        setRuntimeCourses(cached.data);
    }

    try {
        const courses = await fetchFromProxy();
        writeLocalCache(CACHE_KEY, courses);
        setRuntimeCourses(courses);
        return courses;
    } catch (err) {
        if (cached?.data?.length) {
            setRuntimeCourses(cached.data);
            return cached.data;
        }
        throw err;
    }
}

/** Preload during the startup loading screen. */
export async function preloadWebsiteCourses() {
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
