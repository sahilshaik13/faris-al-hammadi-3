/** Static coming-soon cards for the classes section (thumbnails in course-thumbnails/courses/). */
export const comingSoonClasses = [
    {
        id: 'coming-soon-control-diet',
        title: 'Coming Soon',
        thumbnailKey: 'control-diet',
        comingSoon: true,
    },
    {
        id: 'coming-soon-contrl-phone',
        title: 'Coming Soon',
        thumbnailKey: 'contrl-phone',
        comingSoon: true,
    },
];

/**
 * @param {Record<string, string>} pool
 * @returns {Array<{ id: string, title: string, comingSoon: boolean, display_thumbnail_url: string | null }>}
 */
export function withComingSoonThumbnails(pool) {
    return comingSoonClasses.map((course) => ({
        ...course,
        display_thumbnail_url: pool?.[course.thumbnailKey] ?? null,
    }));
}
