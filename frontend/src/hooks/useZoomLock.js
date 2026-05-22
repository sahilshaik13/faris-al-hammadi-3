import { useEffect } from 'react';

/**
 * Counters browser zoom (Ctrl+/-, Ctrl+scroll) by applying an inverse
 * CSS transform to the root element. This keeps the layout identical
 * regardless of browser zoom level (25% → 500%).
 *
 * Mobile pinch zoom is blocked via the viewport meta tag.
 */
export default function useZoomLock() {
    useEffect(() => {
        // Mobile/tablet: skip — resize from URL bar + transform breaks the reel layout.
        const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        const narrow = window.matchMedia('(max-width: 1023px)').matches;
        if (coarse || narrow) return undefined;

        // Capture the device pixel ratio at page load (= 100% zoom baseline).
        // On a Retina display this might be 2, on a standard display 1.
        const baseDPR = window.devicePixelRatio;

        const root = document.documentElement;

        function counterZoom() {
            const currentDPR = window.devicePixelRatio;
            const zoomFactor = currentDPR / baseDPR;

            if (Math.abs(zoomFactor - 1) > 0.01) {
                // Scale the entire page inversely to the zoom
                root.style.transform = `scale(${1 / zoomFactor})`;
                root.style.transformOrigin = 'top left';
                // Expand the element so it fills the zoomed viewport
                root.style.width = `${zoomFactor * 100}%`;
                root.style.height = `${zoomFactor * 100}%`;
            } else {
                root.style.transform = '';
                root.style.transformOrigin = '';
                root.style.width = '';
                root.style.height = '';
            }
        }

        // devicePixelRatio changes trigger this media query listener
        // — more reliable than resize for detecting Ctrl+/- zoom.
        let mql = window.matchMedia(
            `(resolution: ${baseDPR}dppx)`,
        );

        function onZoomChange() {
            counterZoom();
            // Re-create the media query with the NEW dpr so we catch the next change
            mql.removeEventListener('change', onZoomChange);
            mql = window.matchMedia(
                `(resolution: ${window.devicePixelRatio}dppx)`,
            );
            mql.addEventListener('change', onZoomChange);
        }

        mql.addEventListener('change', onZoomChange);

        // Resize fallback for desktop window resize only (not mobile URL bar)
        let rafId;
        const onResize = () => {
            if (window.innerWidth < 1024) return;
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(counterZoom);
        };
        window.addEventListener('resize', onResize);

        // Run once on mount
        counterZoom();

        return () => {
            mql.removeEventListener('change', onZoomChange);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(rafId);
            root.style.transform = '';
            root.style.transformOrigin = '';
            root.style.width = '';
            root.style.height = '';
        };
    }, []);
}
