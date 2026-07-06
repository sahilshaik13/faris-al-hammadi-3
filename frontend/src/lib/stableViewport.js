import { getBreakpoint } from '@/lib/breakpoints';

/**
 * Keeps --app-vh in sync with the visible viewport (browser chrome included).
 * Uses visualViewport so mobile URL bars resize scenes instead of clipping them.
 */
export function initStableViewport() {
    if (typeof window === 'undefined') return () => {};

    let rafId = 0;
    let lastHeight = 0;

    const measure = () =>
        Math.round(window.visualViewport?.height ?? window.innerHeight);

    const apply = (px) => {
        const h = Math.max(px, 1);
        if (h === lastHeight) return;
        lastHeight = h;
        document.documentElement.style.setProperty('--app-vh', `${h}px`);
        document.documentElement.style.setProperty('--app-vh-unit', `${h * 0.01}px`);
        window.dispatchEvent(new Event('app-vh-change'));
    };

    const sync = () => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => apply(measure()));
    };

    sync();
    [50, 150, 350, 800, 1600].forEach((ms) => setTimeout(sync, ms));

    const onOrientation = () => setTimeout(sync, 120);

    window.addEventListener('resize', sync);
    window.addEventListener('orientationchange', onOrientation);
    window.visualViewport?.addEventListener('resize', sync);
    window.visualViewport?.addEventListener('scroll', sync);

    return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', sync);
        window.removeEventListener('orientationchange', onOrientation);
        window.visualViewport?.removeEventListener('resize', sync);
        window.visualViewport?.removeEventListener('scroll', sync);
        document.documentElement.style.removeProperty('--app-vh');
        document.documentElement.style.removeProperty('--app-vh-unit');
    };
}

/** ScrollTrigger pin distance — matches the live visible viewport height. */
export function getViewportHeight() {
    if (typeof window === 'undefined') return 0;

    const css = getComputedStyle(document.documentElement).getPropertyValue('--app-vh');
    const parsed = parseFloat(css);
    if (parsed > 0) return Math.round(parsed);

    return Math.round(window.visualViewport?.height ?? window.innerHeight);
}

/** Fluid layout helper — maps viewport width to a value between min and max. */
export function fluidSize(width, { min, max, minWidth = 320, maxWidth = 1440 }) {
    const w = Math.max(minWidth, Math.min(maxWidth, width));
    const t = (w - minWidth) / (maxWidth - minWidth);
    return min + (max - min) * t;
}

export function getBreakpointTier(width = typeof window !== 'undefined' ? window.innerWidth : 1024) {
    return getBreakpoint(width);
}
