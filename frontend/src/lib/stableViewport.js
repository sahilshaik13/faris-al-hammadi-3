import { getBreakpoint, isMobile } from '@/lib/breakpoints';

/**
 * MOBILE ONLY — locks viewport height so URL bar show/hide does not resize scenes.
 * Tablet and desktop use standard 100vh in CSS.
 */
export function initStableViewport() {
    if (typeof window === 'undefined') return () => {};

    if (!isMobile()) {
        document.documentElement.style.removeProperty('--app-vh');
        document.documentElement.style.removeProperty('--app-vh-unit');
        return () => {};
    }

    const measure = () =>
        Math.round(window.visualViewport?.height ?? window.innerHeight);

    const apply = (px) => {
        const h = Math.max(px, 1);
        document.documentElement.style.setProperty('--app-vh', `${h}px`);
        document.documentElement.style.setProperty('--app-vh-unit', `${h * 0.01}px`);
    };

    let samples = [];
    const sample = () => {
        samples.push(measure());
        apply(Math.max(...samples));
    };

    sample();
    requestAnimationFrame(sample);
    [50, 150, 350].forEach((ms) => setTimeout(sample, ms));

    const onOrientation = () => {
        if (!isMobile()) return;
        samples = [];
        setTimeout(() => {
            apply(measure());
            window.dispatchEvent(new Event('app-vh-change'));
        }, 120);
    };

    window.addEventListener('orientationchange', onOrientation);

    const onResize = () => {
        const bp = getBreakpoint();
        if (bp !== 'mobile') {
            document.documentElement.style.removeProperty('--app-vh');
            document.documentElement.style.removeProperty('--app-vh-unit');
            return;
        }
        sample();
    };
    window.addEventListener('resize', onResize);

    return () => {
        window.removeEventListener('orientationchange', onOrientation);
        window.removeEventListener('resize', onResize);
        document.documentElement.style.removeProperty('--app-vh');
        document.documentElement.style.removeProperty('--app-vh-unit');
    };
}

/** ScrollTrigger pin distance — tier-specific height. */
export function getViewportHeight() {
    if (typeof window === 'undefined') return 0;
    const bp = getBreakpoint();
    if (bp === 'mobile') {
        const css = getComputedStyle(document.documentElement).getPropertyValue('--app-vh');
        const parsed = parseFloat(css);
        if (parsed > 0) return Math.round(parsed);
    }
    return Math.round(window.innerHeight);
}
