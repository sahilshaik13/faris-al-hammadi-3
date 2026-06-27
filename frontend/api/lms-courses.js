/**
 * Server-side course proxy with instant snapshot fallback.
 *
 * Strategy:
 *   1. Return bundled snapshot immediately if LMS is slow/unavailable
 *   2. Try LMS with a 4s timeout (fits within Vercel's 10s limit)
 *   3. CDN caches successful responses for 24 hours
 *
 * Static /courses.json is also baked at build time for zero-latency CDN delivery.
 */

const { fetchCoursesFromLms } = require('./lms-fetch');

let snapshot;
try {
    snapshot = require('./courses-snapshot.json');
} catch (_) {
    snapshot = [];
}

const CACHE_HEADERS = 'public, s-maxage=86400, stale-while-revalidate=604800';

function sendCourses(res, courses, source) {
    res.setHeader('Cache-Control', CACHE_HEADERS);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('X-Course-Source', source);
    return res.status(200).json(courses);
}

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const courses = await fetchCoursesFromLms();
        if (courses.length > 0) {
            return sendCourses(res, courses, 'lms');
        }
    } catch (_) {
        // Fall through to snapshot
    }

    if (Array.isArray(snapshot) && snapshot.length > 0) {
        return sendCourses(res, snapshot, 'snapshot');
    }

    return res.status(502).json({ error: 'No courses available', courses: [] });
};
