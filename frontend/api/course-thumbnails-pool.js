/**
 * Server-side thumbnail pool — browser never calls Supabase directly.
 */
const { fetchCourseThumbnailPool } = require('./supabase-thumbnails');

let snapshot;
try {
    snapshot = require('./course-thumbnails-snapshot.json');
} catch (_) {
    snapshot = {};
}

const CACHE_HEADERS = 'public, s-maxage=86400, stale-while-revalidate=604800';

function hasPoolEntries(pool) {
    return pool && typeof pool === 'object' && !Array.isArray(pool) && Object.keys(pool).length > 0;
}

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const pool = await fetchCourseThumbnailPool();
        if (hasPoolEntries(pool)) {
            res.setHeader('Cache-Control', CACHE_HEADERS);
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('X-Thumbnail-Source', 'supabase');
            return res.status(200).json(pool);
        }
    } catch (_) {
        /* fall through to bundled snapshot */
    }

    if (hasPoolEntries(snapshot)) {
        res.setHeader('Cache-Control', CACHE_HEADERS);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('X-Thumbnail-Source', 'snapshot');
        return res.status(200).json(snapshot);
    }

    return res.status(502).json({ error: 'No thumbnails available', pool: {} });
};
