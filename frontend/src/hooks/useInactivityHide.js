import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/scrollConfig';

/**
 * Visible on activity; hides after `delayMs` with no scroll/wheel/touch.
 */
export default function useInactivityHide(delayMs = 1000) {
    const [visible, setVisible] = useState(true);
    const timerRef = useRef(null);

    const ping = useCallback(() => {
        setVisible(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setVisible(false), delayMs);
    }, [delayMs]);

    useEffect(() => {
        if (prefersReducedMotion()) return undefined;

        ping();

        const onLenisScroll = () => ping();
        const onWindowScroll = () => ping();
        const onWheel = () => ping();
        const onTouchMove = () => ping();

        let lenisOff = null;
        let pollId = null;

        const bindLenis = () => {
            const lenis = window.__lenis;
            if (!lenis) return false;
            lenisOff = lenis.on('scroll', onLenisScroll);
            return true;
        };

        if (!bindLenis()) {
            window.addEventListener('scroll', onWindowScroll, { passive: true });
            pollId = setInterval(() => {
                if (bindLenis()) {
                    window.removeEventListener('scroll', onWindowScroll);
                    clearInterval(pollId);
                }
            }, 80);
        }

        window.addEventListener('wheel', onWheel, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            if (pollId) clearInterval(pollId);
            window.removeEventListener('scroll', onWindowScroll);
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchmove', onTouchMove);
            lenisOff?.();
        };
    }, [ping]);

    return { visible, ping };
}
