/** Shared scroll / motion tuning — snappy feel, minimal input lag. */

export function prefersReducedMotion() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getLenisOptions() {
    const reduced = prefersReducedMotion();
    if (reduced) {
        return {
            lerp: 1,
            duration: 0,
            smoothWheel: false,
            smoothTouch: false,
            wheelMultiplier: 1,
            touchMultiplier: 1,
        };
    }
    return {
        lerp: 0.14,
        duration: 0.85,
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
    };
}

export function configureScrollTriggers(ScrollTrigger) {
    if (!ScrollTrigger) return;
    ScrollTrigger.config({
        limitCallbacks: true,
        ignoreMobileResize: true,
    });
}
