import gsap from 'gsap';
import { isMobile } from '@/lib/breakpoints';

/** Shared scroll / motion tuning — snappy feel, minimal input lag. */

export function prefersReducedMotion() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** ScrollTrigger scrub lag (seconds) for pinned narrative sections. */
export const PINNED_SECTION_SCRUB = 1.35;

export function getLenisOptions() {
    const reduced = prefersReducedMotion();
    const mobile = typeof window !== 'undefined' && isMobile();

    if (reduced) {
        return {
            lerp: 1,
            duration: 0,
            smoothWheel: false,
            smoothTouch: false,
            syncTouch: false,
            wheelMultiplier: 1,
            touchMultiplier: 1,
        };
    }
    return {
        lerp: mobile ? 0.12 : 0.1,
        duration: mobile ? 1.0 : 1.2,
        smoothWheel: true,
        smoothTouch: false,
        syncTouch: mobile,
        syncTouchLerp: 0.065,
        wheelMultiplier: mobile ? 1 : 1,
        touchMultiplier: mobile ? 1.8 : 1.2,
    };
}

export function configureScrollTriggers(ScrollTrigger) {
    if (!ScrollTrigger) return;
    ScrollTrigger.config({
        limitCallbacks: true,
        /* Allow refresh on mobile — required after --app-vh lock + horizontal pin setup */
        ignoreMobileResize: false,
    });
    ScrollTrigger.defaults({
        scroller: typeof document !== 'undefined' ? document.documentElement : undefined,
    });
}

/**
 * Lenis + ScrollTrigger — no scrollerProxy (breaks pin/progress on desktop).
 * ScrollTrigger.update runs on every Lenis scroll tick.
 */
export function bindLenisToScrollTrigger(lenis, ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return raf;
}
