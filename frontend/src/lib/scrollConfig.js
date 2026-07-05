import gsap from 'gsap';
import { isMobile } from '@/lib/breakpoints';

/** Shared scroll / motion tuning — snappy feel, minimal input lag. */

export function prefersReducedMotion() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** ScrollTrigger scrub lag (seconds) for pinned narrative sections — higher = silkier. */
export const PINNED_SECTION_SCRUB = 1.35;

/** Tighter scrub for horizontal pin carousels — reduces jump when pin releases. */
export const HORIZONTAL_PIN_SCRUB = 0.45;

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
        /* Lower lerp = floatier, silkier wheel scroll (Lenis). */
        lerp: mobile ? 0.085 : 0.065,
        duration: mobile ? 1.15 : 1.4,
        smoothWheel: true,
        smoothTouch: false,
        syncTouch: mobile,
        syncTouchLerp: 0.055,
        wheelMultiplier: mobile ? 0.95 : 0.82,
        touchMultiplier: mobile ? 1.65 : 1.15,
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
    /* Drive Lenis from GSAP's ticker so scroll + scrub stay in one RAF loop. */
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(500, 16);
    return raf;
}
