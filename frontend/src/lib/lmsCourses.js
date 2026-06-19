const trimSlash = (value) => (value || '').replace(/\/$/, '');

export const LMS_URL = trimSlash(
    process.env.REACT_APP_LMS_URL || 'https://lms-al-qudwah.vercel.app',
);

export {
    getWebsiteCoursesSnapshot,
    loadWebsiteCourses,
    pickWebsiteCourses,
    preloadWebsiteCourses,
    readWebsiteCoursesCache,
} from '@/lib/website-courses';

/**
 * @deprecated Use loadWebsiteCourses or getWebsiteCoursesSnapshot.
 * @returns {Promise<import('@/lib/website-courses').WebsiteCourse[]>}
 */
export async function fetchWebsiteCourses() {
    const { getWebsiteCoursesSnapshot, loadWebsiteCourses } = await import('@/lib/website-courses');
    const snapshot = getWebsiteCoursesSnapshot();
    if (snapshot?.length) {
        return snapshot;
    }
    return loadWebsiteCourses();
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
