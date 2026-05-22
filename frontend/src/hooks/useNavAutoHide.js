import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/scrollConfig';

const SCROLL_DELTA = 8;
const TOP_ALWAYS_SHOW = 56;

/**
 * Hides the nav while scrolling down, reveals it when scrolling up.
 * Works with Lenis (window.__lenis) and falls back to native scroll.
 */
export default function useNavAutoHide() {
    const [visible, setVisible] = useState(true);
    const lastY = useRef(0);

    useEffect(() => {
        if (prefersReducedMotion()) return undefined;

        let lenisOff = null;
        let pollId = null;

        const apply = (y) => {
            const current = Math.max(0, Math.round(y));

            if (current <= TOP_ALWAYS_SHOW) {
                setVisible(true);
                lastY.current = current;
                return;
            }

            const delta = current - lastY.current;
            if (delta > SCROLL_DELTA) setVisible(false);
            else if (delta < -SCROLL_DELTA) setVisible(true);

            lastY.current = current;
        };

        const onLenisScroll = (lenis) => apply(lenis.scroll);
        const onWindowScroll = () =>
            apply(window.scrollY || document.documentElement.scrollTop);

        const bindLenis = () => {
            const lenis = window.__lenis;
            if (!lenis) return false;
            lenisOff = lenis.on('scroll', onLenisScroll);
            onLenisScroll(lenis);
            return true;
        };

        if (!bindLenis()) {
            window.addEventListener('scroll', onWindowScroll, { passive: true });
            onWindowScroll();
            pollId = setInterval(() => {
                if (bindLenis()) {
                    window.removeEventListener('scroll', onWindowScroll);
                    clearInterval(pollId);
                }
            }, 80);
        }

        return () => {
            if (pollId) clearInterval(pollId);
            window.removeEventListener('scroll', onWindowScroll);
            lenisOff?.();
        };
    }, []);

    return visible;
}
