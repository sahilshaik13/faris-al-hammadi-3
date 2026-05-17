import { useEffect, useRef, useState } from 'react';

/**
 * Tracks the currently active scene by observing the closest scroll-snap section.
 * Returns: { activeScene, scrollToScene, sectionRefs }
 */
export const useReelScene = (totalScenes = 10) => {
    const containerRef = useRef(null);
    const sectionRefs = useRef([]);
    const [activeScene, setActiveScene] = useState(1);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
                        const idx = sectionRefs.current.findIndex(
                            (r) => r === entry.target,
                        );
                        if (idx !== -1) setActiveScene(idx + 1);
                    }
                });
            },
            {
                root: container,
                threshold: [0.4, 0.55, 0.7],
            },
        );

        sectionRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [totalScenes]);

    const scrollToScene = (id) => {
        const target = sectionRefs.current[id - 1];
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const setRef = (idx) => (el) => {
        sectionRefs.current[idx] = el;
    };

    return { containerRef, sectionRefs, setRef, activeScene, scrollToScene };
};
