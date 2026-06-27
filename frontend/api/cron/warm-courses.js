/**
 * Cron: refresh course snapshot from LMS (daily).
 * Warms the CDN cache by hitting the LMS directly.
 */
const { fetchCoursesFromLms } = require('../lms-fetch');

function isAuthorized(req) {
    const secret = process.env.CRON_SECRET;
    if (!secret) return true;
    const header = req.headers.authorization || '';
    return header === `Bearer ${secret}`;
}

module.exports = async function handler(req, res) {
    if (req.method !== 'GET' && req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    if (!isAuthorized(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const courses = await fetchCoursesFromLms();
        return res.status(200).json({
            ok: true,
            count: courses.length,
            warmed_at: new Date().toISOString(),
        });
    } catch (err) {
        return res.status(503).json({
            ok: false,
            error: err instanceof Error ? err.message : 'Failed',
            warmed_at: new Date().toISOString(),
        });
    }
};
