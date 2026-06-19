/**
 * Server-side proxy for website class cards (avoids browser CORS).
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

async function fetchPublishedCatalog(base) {
    const response = await fetch(`${base}/courses/public`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
    });
    if (!response.ok) {
        throw new Error(`LMS catalog error (${response.status})`);
    }
    return response.json();
}

async function loadWebsiteCourses(base) {
    const websiteResponse = await fetch(`${base}/courses/public/website`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
    });

    if (websiteResponse.ok) {
        const data = await websiteResponse.json();
        if (Array.isArray(data)) {
            return data;
        }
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
        res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
        return res.status(200).json(courses);
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load courses';
        return res.status(502).json({ error: message });
    }
};
