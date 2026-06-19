export const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;

const memoryStore = new Map();

/**
 * @template T
 * @param {string} key
 * @param {number} [ttlMs]
 * @returns {{ data: T, stale: boolean } | null}
 */
export function readLocalCache(key, ttlMs = DEFAULT_CACHE_TTL_MS) {
    const entry = memoryStore.get(key);
    if (!entry) return null;

    return {
        data: entry.data,
        stale: Date.now() - entry.cachedAt > ttlMs,
    };
}

/** @template T */
export function writeLocalCache(key, data) {
    memoryStore.set(key, {
        data,
        cachedAt: Date.now(),
    });
}

export function removeLocalCache(key) {
    memoryStore.delete(key);
}
