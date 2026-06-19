import { useEffect, useState } from 'react';
import { criticalImageAssets } from '@/lib/images';
import { preloadWebsiteCourses } from '@/lib/website-courses';

const WARM_KEY = 'alq_assets_warmed_v1';

const preloadImage = (src) =>
    new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });

export const useStartupPreload = () => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const run = async () => {
            const wasWarmed = sessionStorage.getItem(WARM_KEY) === '1';
            const minDelay = wasWarmed ? 240 : 700;
            const delayPromise = new Promise((r) => setTimeout(r, minDelay));

            window.__alqRuntimeCache = window.__alqRuntimeCache ?? {
                images: new Set(),
            };

            const imagePreload = Promise.all(
                criticalImageAssets.map((src) => preloadImage(src)),
            );

            const fontReady = document.fonts?.ready ?? Promise.resolve();
            const coursesPreload = preloadWebsiteCourses().catch(() => []);

            await Promise.all([delayPromise, imagePreload, fontReady, coursesPreload]);

            criticalImageAssets.forEach((src) =>
                window.__alqRuntimeCache.images.add(src),
            );
            sessionStorage.setItem(WARM_KEY, '1');
            window.__alqPreloadReady = true;

            if (!cancelled) setReady(true);
        };

        run();

        return () => {
            cancelled = true;
        };
    }, []);

    return ready;
};

export default useStartupPreload;
