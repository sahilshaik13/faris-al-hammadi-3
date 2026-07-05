import staticThumbnailPool from './course-thumbnails-pool.snapshot.json';

const POOL_CACHE_KEY = 'alq:course-thumbnail-pool';
const STATIC_POOL_URL = '/course-thumbnails-pool.json';
const API_POOL_URL = '/api/course-thumbnails-pool';
const POOL_TTL_MS = 24 * 60 * 60 * 1000;

/** PRD / data.js imageLabel values → courses/ bucket basename */
export const IMAGE_LABEL_TO_THUMBNAIL_KEY = {
    character_building: 'character-building',
    Life_Skills: 'life-skills',
    private_consult: 'private-consult',
};

/** @type {Record<string, string> | null} */
let memoryPool = null;
let loadPromise = null;

export function titleToThumbnailBasename(title) {
    if (!title || typeof title !== 'string') return '';
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

function normalizePool(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return {};
    }
    return Object.fromEntries(
        Object.entries(data).filter(([key, url]) => key && typeof url === 'string' && url.trim()),
    );
}

function readCachedPool() {
    try {
        const raw = localStorage.getItem(POOL_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        const pool = normalizePool(parsed.pool ?? parsed.urls ?? parsed);
        if (Object.keys(pool).length === 0) return null;
        if (Date.now() - (parsed.at ?? 0) > POOL_TTL_MS) return null;
        return pool;
    } catch {
        return null;
    }
}

function writeCachedPool(pool) {
    try {
        localStorage.setItem(
            POOL_CACHE_KEY,
            JSON.stringify({ at: Date.now(), pool }),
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
    return normalizePool(JSON.parse(text));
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

async function revalidatePoolInBackground() {
    try {
        const staticPool = await fetchStaticPool();
        if (Object.keys(staticPool).length > 0) {
            memoryPool = staticPool;
            writeCachedPool(staticPool);
            return;
        }
    } catch {
        /* fall through */
    }

    try {
        const apiPool = await fetchApiPool();
        if (Object.keys(apiPool).length > 0) {
            memoryPool = apiPool;
            writeCachedPool(apiPool);
        }
    } catch {
        /* ignore */
    }
}

async function loadPoolInternal() {
    const cached = readCachedPool();
    if (cached && Object.keys(cached).length > 0) {
        memoryPool = cached;
        void revalidatePoolInBackground();
        return cached;
    }

    try {
        const staticPool = await fetchStaticPool();
        if (Object.keys(staticPool).length > 0) {
            memoryPool = staticPool;
            writeCachedPool(staticPool);
            return staticPool;
        }
    } catch {
        /* fall through */
    }

    try {
        const apiPool = await fetchApiPool();
        if (Object.keys(apiPool).length > 0) {
            memoryPool = apiPool;
            writeCachedPool(apiPool);
            return apiPool;
        }
    } catch {
        /* fall through */
    }

    memoryPool = memoryPool ?? {};
    return memoryPool;
}

/** @returns {Promise<Record<string, string>>} */
export function loadCourseThumbnailPool() {
    if (memoryPool && Object.keys(memoryPool).length > 0) {
        return Promise.resolve(memoryPool);
    }

    if (!loadPromise) {
        loadPromise = loadPoolInternal().finally(() => {
            loadPromise = null;
        });
    }

    return loadPromise;
}

/** @returns {Record<string, string> | null} */
export function getCourseThumbnailPoolSnapshot() {
    if (memoryPool && Object.keys(memoryPool).length > 0) return memoryPool;
    const cached = readCachedPool();
    if (cached && Object.keys(cached).length > 0) return cached;
    const bootstrap = normalizePool(staticThumbnailPool);
    return Object.keys(bootstrap).length > 0 ? bootstrap : null;
}

function resolvePool(pool) {
    if (pool && Object.keys(pool).length > 0) return pool;
    return getCourseThumbnailPoolSnapshot() ?? {};
}

/** @param {string} label data.js imageLabel or similar */
export function imageLabelToThumbnailKey(label) {
    if (!label || typeof label !== 'string') return '';
    if (IMAGE_LABEL_TO_THUMBNAIL_KEY[label]) return IMAGE_LABEL_TO_THUMBNAIL_KEY[label];
    return titleToThumbnailBasename(label.replace(/_/g, ' '));
}

/**
 * @param {string} key courses/ bucket basename
 * @param {Record<string, string>} [pool]
 */
export function getCourseThumbnailByKey(key, pool) {
    const resolved = resolvePool(pool);
    if (!key) return null;
    return resolved[key] ?? null;
}

/**
 * @param {string} label data.js imageLabel
 * @param {Record<string, string>} [pool]
 */
export function getCourseThumbnailForImageLabel(label, pool) {
    const key = imageLabelToThumbnailKey(label);
    return getCourseThumbnailByKey(key, pool);
}

/**
 * Resolve thumbnail URL for a course title from the courses/ bucket map.
 * @param {string} title
 * @param {Record<string, string>} [pool]
 */
export function getCourseThumbnailForTitle(title, pool) {
    const resolved = resolvePool(pool);
    const key = titleToThumbnailBasename(title);
    return (key && resolved[key]) || null;
}

/**
 * Attach display thumbnails matched by course title (courses/ folder in bucket).
 * @param {Array<{id: string, title: string}>} courses
 * @param {Record<string, string>} pool
 */
export function applyWebsiteCourseThumbnails(courses, pool) {
    if (!Array.isArray(courses)) return [];
    return courses.map((course) => ({
        ...course,
        display_thumbnail_url: getCourseThumbnailForTitle(course.title, pool),
    }));
}
