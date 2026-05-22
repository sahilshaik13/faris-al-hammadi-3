import { useEffect, useState } from 'react';
import { getBreakpoint, MQ } from '@/lib/breakpoints';

/**
 * Returns 'mobile' | 'tablet' | 'desktop' — use for JS-only splits (ScrollTrigger, carousel math).
 * For layout, prefer <MobileOnly> / <TabletOnly> / <DesktopOnly> so CSS stays separate.
 */
export default function useBreakpoint() {
    const [bp, setBp] = useState(() =>
        typeof window !== 'undefined' ? getBreakpoint() : 'desktop',
    );

    useEffect(() => {
        const mobile = window.matchMedia(MQ.mobile);
        const tablet = window.matchMedia(MQ.tablet);
        const desktop = window.matchMedia(MQ.desktop);

        const sync = () => {
            if (desktop.matches) setBp('desktop');
            else if (tablet.matches) setBp('tablet');
            else setBp('mobile');
        };

        sync();
        mobile.addEventListener('change', sync);
        tablet.addEventListener('change', sync);
        desktop.addEventListener('change', sync);
        return () => {
            mobile.removeEventListener('change', sync);
            tablet.removeEventListener('change', sync);
            desktop.removeEventListener('change', sync);
        };
    }, []);

    return bp;
}
