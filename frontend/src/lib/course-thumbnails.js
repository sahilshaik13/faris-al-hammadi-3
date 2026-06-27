import { supabase, isSupabaseStorageConfigured } from '@/lib/supabaseStorage';

const POOL_CACHE_KEY = 'alq:course-thumbnail-pool';
const POOL_URL = '/course-thumbnails-pool.json';
const POOL_TTL_MS = 24 * 60 * 60 * 1000;
const IMAGE_EXT = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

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

async function listImagesRecursive(prefix = '') {
    if (!supabase) return [];

    const { data, error } = await supabase.storage
        .from('course-thumbnails')
        .list(prefix, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

    if (error) throw error;

    const urls = [];
    const base = process.env.REACT_APP_SUPABASE_URL?.replace(/\/$/, '');

    for (const item of data || []) {
        const path = prefix ? `${prefix}/${item.name}` : item.name;
        const isFolder = item.id == null && !IMAGE_EXT.test(item.name);

        if (isFolder) {
            urls.push(...(await listImagesRecursive(path)));
        } else if (IMAGE_EXT.test(item.name) && base) {
            urls.push(`${base}/storage/v1/object/public/course-thumbnails/${path}`);
        }
    }

    return urls;
}

async function fetchStaticPool() {
    const response = await fetch(POOL_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
        throw new Error(`Thumbnail pool unavailable (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Invalid thumbnail pool payload');
    }

    return data.filter(Boolean);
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

    if (isSupabaseStorageConfigured && supabase) {
        try {
            const livePool = await listImagesRecursive();
            livePool.sort((a, b) => a.localeCompare(b));
            if (livePool.length > 0) {
                memoryPool = livePool;
                writeCachedPool(livePool);
                return livePool;
            }
        } catch {
            /* fall through */
        }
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
 * @param {number} index - position in the course list (0-based)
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
