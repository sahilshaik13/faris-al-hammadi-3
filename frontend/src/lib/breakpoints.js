/** Single source of truth — mobile / tablet / desktop (matches Tailwind screens). */
export const BP = {
    mobileMax: 767,
    tabletMin: 768,
    tabletMax: 1023,
    desktopMin: 1024,
};

export const MQ = {
    mobile: `(max-width: ${BP.mobileMax}px)`,
    tablet: `(min-width: ${BP.tabletMin}px) and (max-width: ${BP.tabletMax}px)`,
    desktop: `(min-width: ${BP.desktopMin}px)`,
    belowDesktop: `(max-width: ${BP.tabletMax}px)`,
};

export function getBreakpoint(width = typeof window !== 'undefined' ? window.innerWidth : BP.desktopMin) {
    if (width <= BP.mobileMax) return 'mobile';
    if (width <= BP.tabletMax) return 'tablet';
    return 'desktop';
}

export function isMobile(width) {
    return getBreakpoint(width) === 'mobile';
}

export function isTablet(width) {
    return getBreakpoint(width) === 'tablet';
}

export function isDesktop(width) {
    return getBreakpoint(width) === 'desktop';
}
