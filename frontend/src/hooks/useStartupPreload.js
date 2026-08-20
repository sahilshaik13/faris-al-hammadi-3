import { useEffect, useState } from 'react';
import { criticalImageAssets } from '@/lib/images';
import { getWebsiteCoursesSnapshot, preloadWebsiteCourses } from '@/lib/website-courses';

const WARM_KEY = 'alq_assets_warmed_v1';
const MIN_DISPLAY_MS = 2000; // loading screen always visible for at least 2 s

const preloadImage = (src) =>
    new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });

export const useStartupPreload = () => {
    const [state, setState] = useState({
        ready: false,
        progress: 0,
        stage: 'Preparing experience',
    });

    useEffect(() => {
        let cancelled = false;

        const run = async () => {
            const startedAt = Date.now();
            const wasWarmed = sessionStorage.getItem(WARM_KEY) === '1';
            const hasCourses = (getWebsiteCoursesSnapshot() ?? []).length > 0;
            const minDelay = wasWarmed || hasCourses ? 0 : 400;

            window.__alqRuntimeCache = window.__alqRuntimeCache ?? {
                images: new Set(),
            };

            const progressByKey = {
                delay: minDelay > 0 ? 0 : 1,
                fonts: 0,
                courses: hasCourses ? 1 : 0,
                images:
                    criticalImageAssets.length > 0
                        ? 0
                        : 1,
            };

            const updateProgress = (stage) => {
                const aggregate =
                    progressByKey.delay * 0.1 +
                    progressByKey.fonts * 0.2 +
                    progressByKey.courses * 0.25 +
                    progressByKey.images * 0.45;
                if (!cancelled) {
                    setState((prev) => ({
                        ...prev,
                        progress: Math.round(Math.min(1, aggregate) * 100),
                        stage: stage ?? prev.stage,
                    }));
                }
            };

            if (!cancelled) {
                setState((prev) => ({ ...prev, stage: 'Loading assets' }));
            }

            const delayPromise =
                minDelay > 0
                    ? new Promise((r) => setTimeout(r, minDelay)).then(() => {
                          progressByKey.delay = 1;
                          updateProgress('Loading fonts');
                      })
                    : Promise.resolve();

            const fontReady = (document.fonts?.ready ?? Promise.resolve()).then(() => {
                progressByKey.fonts = 1;
                updateProgress('Loading course data');
            });

            const coursesPreload = preloadWebsiteCourses()
                .catch(() => [])
                .then(() => {
                    progressByKey.courses = 1;
                    updateProgress('Loading visuals');
                });

            const imageTotal = criticalImageAssets.length;
            const imagePreload = Promise.all(
                criticalImageAssets.map((src) =>
                    preloadImage(src).then(() => {
                        progressByKey.images += 1 / imageTotal;
                        updateProgress('Loading visuals');
                    }),
                ),
            );

            // Wait for all preload tasks AND the minimum display duration
            const minDisplayPromise = new Promise((r) =>
                setTimeout(r, Math.max(0, MIN_DISPLAY_MS - (Date.now() - startedAt)))
            );
            await Promise.all([delayPromise, fontReady, coursesPreload, imagePreload, minDisplayPromise]);

            criticalImageAssets.forEach((src) =>
                window.__alqRuntimeCache.images.add(src),
            );
            sessionStorage.setItem(WARM_KEY, '1');
            window.__alqPreloadReady = true;

            if (!cancelled) {
                setState({
                    ready: true,
                    progress: 100,
                    stage: 'Ready',
                });
            }
        };

        run();

        return () => {
            cancelled = true;
        };
    }, []);

    return state;
};

export default useStartupPreload;
