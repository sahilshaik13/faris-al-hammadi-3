/**
 * Cron job: Warm the /api/lms-courses cache every hour.
 *
 * This calls the LMS API directly and warms Vercel's CDN edge cache
 * by making an internal request to /api/lms-courses.
 * Result: website visitors always get instant cached responses.
 *
 * Schedule: every hour (0 */1 * * *)
 * Required env: CRON_SECRET (optional, for auth)
 */

const DEFAULT_LMS_API = 'https://lms-al-qudwah.vercel.app/api/v1';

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

    const base = (process.env.LMS_API_URL || DEFAULT_LMS_API).replace(/\/$/, '');
    const results = { website_endpoint: null, public_catalog: null };

    // Try the dedicated website endpoint
    try {
        const resp = await fetch(`${base}/courses/public/website`, {
            headers: { Accept: 'application/json' },
        });
        if (resp.ok) {
            const data = await resp.json();
            results.website_endpoint = {
                ok: true,
                count: Array.isArray(data) ? data.length : 0,
            };
        } else {
            results.website_endpoint = { ok: false, status: resp.status };
        }
    } catch (err) {
        results.website_endpoint = { ok: false, error: err.message };
    }

    // Also warm the public catalog as fallback
    try {
        const resp = await fetch(`${base}/courses/public`, {
            headers: { Accept: 'application/json' },
        });
        if (resp.ok) {
            const data = await resp.json();
            results.public_catalog = {
                ok: true,
                count: Array.isArray(data) ? data.length : 0,
            };
        } else {
            results.public_catalog = { ok: false, status: resp.status };
        }
    } catch (err) {
        results.public_catalog = { ok: false, error: err.message };
    }

    const ok = results.website_endpoint?.ok || results.public_catalog?.ok;

    return res.status(ok ? 200 : 503).json({
        ok,
        warmed_at: new Date().toISOString(),
        results,
    });
};
