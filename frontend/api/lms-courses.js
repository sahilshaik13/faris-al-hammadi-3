/**
 * Server-side proxy for website class cards.
 *
 * Caching strategy:
 *   - Vercel CDN caches this response for 1 hour (s-maxage=3600)
 *   - Stale responses served for up to 12 hours while revalidating in background
 *   - Cron job warms the cache every hour so users never wait for LMS
 *   - Falls back to a hardcoded empty array only if LMS is completely unreachable
 *
 * Vercel env (server-side):
 *   LMS_API_URL=https://lms-al-qudwah.vercel.app/api/v1
 */

const DEFAULT_LMS_API = 'https://lms-al-qudwah.vercel.app/api/v1';

function getLmsApiBase() {
    return (process.env.LMS_API_URL || DEFAULT_LMS_API).replace(/\/$/, '');
}

function pickWebsiteCourses(published) {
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

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });
        return response;
    } finally {
        clearTimeout(timer);
    }
}

async function fetchPublishedCatalog(base) {
    const response = await fetchWithTimeout(`${base}/courses/public`, {
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`LMS catalog error (${response.status})`);
    }

    const text = await response.text();
    if (text.startsWith('<')) {
        throw new Error('LMS returned HTML instead of JSON');
    }

    return JSON.parse(text);
}

async function loadWebsiteCourses(base) {
    try {
        const websiteResponse = await fetchWithTimeout(`${base}/courses/public/website`, {
            headers: { Accept: 'application/json' },
        });

        if (websiteResponse.ok) {
            const text = await websiteResponse.text();
            if (!text.startsWith('<')) {
                const data = JSON.parse(text);
                if (Array.isArray(data) && data.length > 0) {
                    return data;
                }
            }
        }
    } catch (_) {
        // Fall through to generic catalog
    }

    const published = await fetchPublishedCatalog(base);
    return pickWebsiteCourses(published);
}

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const courses = await loadWebsiteCourses(getLmsApiBase());

        // CDN caches for 1 hour, serves stale up to 12 hours while revalidating
        res.setHeader(
            'Cache-Control',
            'public, s-maxage=3600, stale-while-revalidate=43200'
        );
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).json(courses);
    } catch (err) {
        // Even on error, allow CDN to serve stale if available
        res.setHeader(
            'Cache-Control',
            'public, s-maxage=60, stale-while-revalidate=43200, stale-if-error=86400'
        );
        const message = err instanceof Error ? err.message : 'Failed to load courses';
        return res.status(502).json({ error: message, courses: [] });
    }
};
