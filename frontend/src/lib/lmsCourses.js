const trimSlash = (value) => (value || '').replace(/\/$/, '');

export const LMS_URL = trimSlash(
    process.env.REACT_APP_LMS_URL || 'https://lms-al-qudwah.vercel.app',
);

const DIRECT_API_URL = trimSlash(
    process.env.REACT_APP_LMS_API_URL || (LMS_URL ? `${LMS_URL}/api/v1` : ''),
);

/** @typedef {{ id: string, title: string, thumbnail_url?: string | null }} WebsiteCourse */

/** @param {unknown[]} published */
export function pickWebsiteCourses(published) {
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

async function fetchFromProxy() {
    const response = await fetch('/api/lms-courses', {
        method: 'GET',
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Failed to load courses (${response.status})`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
}

async function fetchPublishedCatalog() {
    if (!DIRECT_API_URL) {
        return [];
    }

    const response = await fetch(`${DIRECT_API_URL}/courses/public`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Failed to load courses (${response.status})`);
    }

    const published = await response.json();
    return pickWebsiteCourses(published);
}

/**
 * Fetch published courses for the marketing website classes section.
 * @returns {Promise<WebsiteCourse[]>}
 */
export async function fetchWebsiteCourses() {
    try {
        return await fetchFromProxy();
    } catch {
        try {
            return await fetchPublishedCatalog();
        } catch {
            return [];
        }
    }
}

/**
 * Guest-accessible LMS URL for a course (browse/enroll without prior login).
 * @param {string} courseId
 */
export function getCourseGuestUrl(courseId) {
    if (!LMS_URL) return '#';
    return `${LMS_URL}/courses?enroll=${encodeURIComponent(courseId)}`;
}

/**
 * Split a course title into primary / secondary lines for the card layout.
 * @param {string} title
 */
export function splitCourseTitle(title) {
    const trimmed = (title || '').trim();
    if (!trimmed) return { primary: 'Course', secondary: '' };

    const words = trimmed.split(/\s+/);
    if (words.length === 1) {
        return { primary: words[0].toUpperCase(), secondary: '' };
    }

    const midpoint = Math.ceil(words.length / 2);
    return {
        primary: words.slice(0, midpoint).join(' ').toUpperCase(),
        secondary: words.slice(midpoint).join(' ').toUpperCase(),
    };
}

const COUNT_WORDS = [
    'Zero',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
];

/** @param {number} count */
export function countToWord(count) {
    return COUNT_WORDS[count] ?? String(count);
}
