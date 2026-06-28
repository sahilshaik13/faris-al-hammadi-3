import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let refreshTimer = null;

/** Debounced global ScrollTrigger refresh — avoids layout storms on mount/resize. */
export function scheduleScrollTriggerRefresh(delayMs = 180) {
    if (refreshTimer) clearTimeout(refreshTimer);
    if (delayMs <= 0) {
        refreshTimer = null;
        ScrollTrigger.refresh();
        return;
    }
    refreshTimer = setTimeout(() => {
        refreshTimer = null;
        ScrollTrigger.refresh();
    }, delayMs);
}

export function cancelScheduledScrollTriggerRefresh() {
    if (refreshTimer) {
        clearTimeout(refreshTimer);
        refreshTimer = null;
    }
}

gsap.registerPlugin(ScrollTrigger);
