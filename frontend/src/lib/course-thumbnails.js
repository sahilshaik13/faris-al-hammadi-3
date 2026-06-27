const POOL_CACHE_KEY = 'alq:course-thumbnail-pool';
const STATIC_POOL_URL = '/course-thumbnails-pool.json';
const API_POOL_URL = '/api/course-thumbnails-pool';
const POOL_TTL_MS = 24 * 60 * 60 * 1000;

let memoryPool = null;
let loadPromise = null;

function readCachedPool() {
    try {
        const raw = localStorage.getItem(POOL_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.urls) || parsed.urls.length === 0) return null;
        if (Date.now() - parsed.at > POOL_TTL_MS) return null;
        return parsed.urls;
    } catch {
        return null;
    }
}

function writeCachedPool(urls) {
    try {
        localStorage.setItem(
            POOL_CACHE_KEY,
            JSON.stringify({ at: Date.now(), urls }),
        );
    } catch {
        /* ignore quota errors */
    }
}

async function parsePoolResponse(response) {
    const text = await response.text();
    if (!text || text.trimStart().startsWith('<')) {
        throw new Error('Received HTML instead of thumbnail pool');
    }

    const data = JSON.parse(text);
    if (Array.isArray(data)) {
        return data.filter(Boolean);
    }
    if (Array.isArray(data?.urls)) {
        return data.urls.filter(Boolean);
    }
    return [];
}

async function fetchStaticPool() {
    const response = await fetch(STATIC_POOL_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
        throw new Error(`Static pool unavailable (${response.status})`);
    }
    return parsePoolResponse(response);
}

async function fetchApiPool() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
        const response = await fetch(API_POOL_URL, {
            headers: { Accept: 'application/json' },
            signal: controller.signal,
        });
        if (!response.ok) {
            throw new Error(`API pool unavailable (${response.status})`);
        }
        return parsePoolResponse(response);
    } finally {
        clearTimeout(timer);
    }
}

async function loadPoolInternal() {
    const cached = readCachedPool();
    if (cached?.length) {
        memoryPool = cached;
    }

    try {
        const staticPool = await fetchStaticPool();
        if (staticPool.length > 0) {
            memoryPool = staticPool;
            writeCachedPool(staticPool);
            return staticPool;
        }
    } catch {
        /* fall through */
    }

    try {
        const apiPool = await fetchApiPool();
        if (apiPool.length > 0) {
            memoryPool = apiPool;
            writeCachedPool(apiPool);
            return apiPool;
        }
    } catch {
        /* fall through */
    }

    if (memoryPool?.length) {
        return memoryPool;
    }

    memoryPool = [];
    return memoryPool;
}

/** @returns {Promise<string[]>} */
export function loadCourseThumbnailPool() {
    if (memoryPool?.length) {
        return Promise.resolve(memoryPool);
    }

    if (!loadPromise) {
        loadPromise = loadPoolInternal().finally(() => {
            loadPromise = null;
        });
    }

    return loadPromise;
}

/** @returns {string[] | null} */
export function getCourseThumbnailPoolSnapshot() {
    if (memoryPool?.length) return memoryPool;
    return readCachedPool();
}

/**
 * Pick a thumbnail URL from the pool in cycle order.
 * @param {number} index
 * @param {string[]} [pool]
 */
export function getCycledCourseThumbnail(index, pool = memoryPool) {
    if (!pool?.length) return null;
    const safeIndex = Number.isFinite(index) && index >= 0 ? index : 0;
    return pool[safeIndex % pool.length];
}

/**
 * Attach website-only display thumbnails (Supabase pool, not LMS).
 * @param {Array<{id: string, title: string}>} courses
 * @param {string[]} pool
 */
export function applyWebsiteCourseThumbnails(courses, pool) {
    if (!Array.isArray(courses)) return [];
    return courses.map((course, index) => ({
        ...course,
        display_thumbnail_url: getCycledCourseThumbnail(index, pool),
    }));
}
