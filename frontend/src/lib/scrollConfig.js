import gsap from 'gsap';
import { isMobile } from '@/lib/breakpoints';

/** Shared scroll / motion tuning — snappy feel, minimal input lag. */

export function prefersReducedMotion() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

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
        lerp: mobile ? 0.1 : 0.14,
        duration: mobile ? 0.75 : 0.85,
        smoothWheel: true,
        smoothTouch: false,
        /* Mobile: route touch through Lenis so ScrollTrigger pin/scrub stays in sync */
        syncTouch: mobile,
        syncTouchLerp: 0.075,
        wheelMultiplier: 1,
        touchMultiplier: mobile ? 1 : 1.2,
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
    gsap.ticker.fps(60);
    return raf;
}
