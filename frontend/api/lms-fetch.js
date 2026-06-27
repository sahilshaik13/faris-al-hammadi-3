/**
 * Shared LMS course fetch logic (used by API, build script, and cron).
 */

const DEFAULT_LMS_API = 'https://lms-al-qudwah.vercel.app/api/v1';
const FETCH_TIMEOUT_MS = 4000;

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

async function fetchWithTimeout(url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        return await fetch(url, {
            ...options,
            signal: controller.signal,
        });
    } finally {
        clearTimeout(timer);
    }
}

async function parseJsonResponse(response) {
    const text = await response.text();
    if (!text || text.trimStart().startsWith('<')) {
        throw new Error('LMS returned HTML instead of JSON');
    }
    return JSON.parse(text);
}

/**
 * Fetch website courses from LMS. Tries /public/website first, then /public.
 * @returns {Promise<Array<{id: string, title: string, thumbnail_url: string|null}>>}
 */
async function fetchCoursesFromLms(base = getLmsApiBase()) {
    const headers = { Accept: 'application/json' };

    try {
        const websiteResponse = await fetchWithTimeout(`${base}/courses/public/website`, { headers });
        if (websiteResponse.ok) {
            const data = await parseJsonResponse(websiteResponse);
            if (Array.isArray(data) && data.length > 0) {
                return data;
            }
        }
    } catch (_) {
        // Fall through
    }

    const publicResponse = await fetchWithTimeout(`${base}/courses/public`, { headers });
    if (!publicResponse.ok) {
        throw new Error(`LMS catalog error (${publicResponse.status})`);
    }

    const published = await parseJsonResponse(publicResponse);
    return pickWebsiteCourses(published);
}

module.exports = {
    DEFAULT_LMS_API,
    FETCH_TIMEOUT_MS,
    getLmsApiBase,
    pickWebsiteCourses,
    fetchCoursesFromLms,
};
