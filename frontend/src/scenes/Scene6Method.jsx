import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { methodSteps } from '@/lib/data';
import { PINNED_SECTION_SCRUB } from '@/lib/scrollConfig';
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import { getViewportHeight } from '@/lib/stableViewport';
import useBreakpoint from '@/hooks/useBreakpoint';
import { useBooking } from '@/components/booking/BookingProvider';

gsap.registerPlugin(ScrollTrigger);

const TRACKER_STROKE_WIDTH = 42;
const NEON_TRAIL_LENGTH_RATIO = 0.16;
const NEON_TRAIL_MIN_LENGTH = 180;
/** Path extends below center so it can slide up through the fixed dot on scroll. */
const PATH_LENGTH_MULTIPLIER = 3.75;
/** Horizontal space between the tracker column and the card stack. */
const TRACKER_CARD_GAP = '3.5rem';

/**
 * Sine path from the center dot through the scroll range only — no extensions
 * above the start or below the end, so the track never overshoots the dot.
 */
function buildSinTrackerPath(viewportWidth, viewportHeight) {
    const width = viewportWidth;
    const stroke = TRACKER_STROKE_WIDTH;
    const cx = width / 2;
    const centerY = viewportHeight / 2;
    const maxSwing = width / 2 - stroke * 0.5;
    const amplitude = Math.max(14, maxSwing * 0.99);
    const waves = 2;
    const insetEnd = stroke * 1.1;

    const scrollSpan = Math.max(0, viewportHeight * (PATH_LENGTH_MULTIPLIER - 1) - insetEnd);
    const totalSpan = scrollSpan;
    const aboveRatio = 0;
    const belowRatio = 0;

    const segments = 180;
    let d = '';

    for (let i = 0; i <= segments; i += 1) {
        const t = i / segments;
        const y = centerY + t * totalSpan;
        const x = cx + amplitude * Math.sin(t * Math.PI * 2 * waves);
        d += i === 0 ? `M ${x.toFixed(2)} ${y.toFixed(2)}` : ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
    }

    return {
        d,
        width,
        viewportHeight,
        strokeWidth: stroke,
        dotRadius: stroke * 0.72,
        dotStroke: Math.max(2.5, stroke * 0.3),
        centerX: cx,
        centerY,
        aboveRatio,
        belowRatio,
    };
}

const PIN_SCROLL_BUFFER_VH = 1.5;
const totalSteps = methodSteps.length;
const CARD_EMPHASIS_BLEND = 0.14;

/** Fluid card stack spacing from live viewport — not fixed breakpoints. */
function getCardStackLayout(viewportHeight = getViewportHeight()) {
    const vh = Math.max(viewportHeight, 320);
    const cardHeightPx = Math.max(88, Math.min(vh * 0.24, 210));
    const gapPx = Math.max(10, Math.min(vh * 0.05, 52));
    const stepTravelPx = cardHeightPx + gapPx;
    return { gapPx, cardHeightPx, stepTravelPx };
}

const StepCard = forwardRef(({ step }, ref) => (
    <article
        ref={ref}
        className="method-step-card w-full shrink-0 will-change-transform"
        data-testid={`method-step-${step.n}`}
    >
        <div className="rounded-2xl border border-[hsl(0_0%_100%/0.08)] bg-[hsl(0_0%_100%/0.05)] p-6 shadow-[0_16px_48px_hsl(0_0%_0%/0.18)] sm:rounded-3xl sm:p-8 md:p-9">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary md:text-[0.95rem]">
                {step.n}
            </span>
            <h3 className="mt-2.5 font-display text-xl font-bold leading-tight text-foreground sm:text-2xl md:text-[1.7rem]">
                {step.title}
            </h3>
            <p className="mt-3 max-w-2xl font-display text-sm leading-relaxed text-foreground/76 sm:text-[0.98rem] md:text-base">
                {step.body}
            </p>
            <p className="mt-4 font-arabic text-lg text-gold sm:text-xl" dir="rtl">
                {step.ar}
            </p>
        </div>
    </article>
));
StepCard.displayName = 'StepCard';

export const Scene6Method = () => {
    const { openBooking } = useBooking();
    const ref = useRef(null);
    const sectionContentRef = useRef(null);
    const planeRef = useRef(null);
    const planeViewportRef = useRef(null);
    const headerRef = useRef(null);
    const glowRef = useRef(null);
    const trackerContainerRef = useRef(null);
    const trackerOuterRef = useRef(null);
    const trackerSvgRef = useRef(null);
    const trackerPathGroupRef = useRef(null);
    const trackerGlowWideRef = useRef(null);
    const trackerGlowTightRef = useRef(null);
    const trackerTrackRef = useRef(null);
    const trackerFillRef = useRef(null);
    const trackerDotRef = useRef(null);
    const trackerMetricsRef = useRef({
        width: 0,
        height: 0,
        strokeWidth: TRACKER_STROKE_WIDTH,
        centerX: 0,
        centerY: 0,
    });
    const cardRefs = useRef([]);
    const timelineRef = useRef(null);
    const bp = useBreakpoint();
    const [stackGapPx, setStackGapPx] = useState(() => getCardStackLayout().gapPx);

    useEffect(() => {
        const syncGap = () => setStackGapPx(getCardStackLayout().gapPx);
        syncGap();
        window.addEventListener('app-vh-change', syncGap);
        window.addEventListener('resize', syncGap);
        window.visualViewport?.addEventListener('resize', syncGap);
        return () => {
            window.removeEventListener('app-vh-change', syncGap);
            window.removeEventListener('resize', syncGap);
            window.visualViewport?.removeEventListener('resize', syncGap);
        };
    }, []);

    useLayoutEffect(() => {
        const section = ref.current;
        const plane = planeRef.current;
        const planeViewport = planeViewportRef.current;
        const header = headerRef.current;
        const glow = glowRef.current;
        const trackerContainer = trackerContainerRef.current;
        const trackerOuter = trackerOuterRef.current;
        const trackerPathGroup = trackerPathGroupRef.current;
        const trackerFill = trackerFillRef.current;
        const trackerTrack = trackerTrackRef.current;
        const trackerDot = trackerDotRef.current;
        const cards = cardRefs.current.filter(Boolean);

        if (
            !section ||
            !plane ||
            !planeViewport ||
            !header ||
            !glow ||
            !trackerContainer ||
            !trackerOuter ||
            !trackerSvgRef.current ||
            !trackerPathGroup ||
            !trackerTrack ||
            !trackerFill ||
            !trackerDot
        ) {
            return undefined;
        }

        const updateTrackerGeometry = () => {
            const container = trackerContainerRef.current;
            const track = trackerTrackRef.current;
            const fill = trackerFillRef.current;
            const glowWide = trackerGlowWideRef.current;
            const glowTight = trackerGlowTightRef.current;
            const svg = trackerSvgRef.current;
            const dot = trackerDotRef.current;
            const sectionContent = sectionContentRef.current;
            if (!container || !track || !fill || !glowWide || !glowTight || !svg || !dot || !sectionContent) return false;

            /* Size the wave to the full pinned section, not the card stack column. */
            const { height } = sectionContent.getBoundingClientRect();
            const { width } = container.getBoundingClientRect();
            if (width < 4 || height < 16) return false;

            const geometry = buildSinTrackerPath(width, height);
            const group = trackerPathGroupRef.current;

            track.setAttribute('d', geometry.d);
            fill.setAttribute('d', geometry.d);
            glowWide.setAttribute('d', geometry.d);
            glowTight.setAttribute('d', geometry.d);
            track.setAttribute('stroke-width', String(geometry.strokeWidth));
            fill.setAttribute('stroke-width', String(geometry.strokeWidth));
            glowWide.setAttribute('stroke-width', String(geometry.strokeWidth * 1.26));
            glowTight.setAttribute('stroke-width', String(geometry.strokeWidth * 0.92));
            svg.setAttribute('viewBox', `0 0 ${geometry.width} ${geometry.viewportHeight}`);

            dot.setAttribute('cx', String(geometry.centerX));
            dot.setAttribute('cy', String(geometry.centerY));
            dot.setAttribute('r', String(geometry.dotRadius));
            dot.setAttribute('stroke-width', String(geometry.dotStroke));

            group?.setAttribute('transform', '');

            trackerMetricsRef.current = {
                width: geometry.width,
                height: geometry.viewportHeight,
                strokeWidth: geometry.strokeWidth,
                centerX: geometry.centerX,
                centerY: geometry.centerY,
                aboveRatio: geometry.aboveRatio,
                belowRatio: geometry.belowRatio,
            };

            return true;
        };

        /** Dot stays fixed — only the path group moves. */
        const alignPathAtProgress = (progress) => {
            const group = trackerPathGroupRef.current;
            const track = trackerTrackRef.current;
            const fill = trackerFillRef.current;
            const glowWide = trackerGlowWideRef.current;
            const glowTight = trackerGlowTightRef.current;
            const { width, height, centerX, centerY, aboveRatio, belowRatio } = trackerMetricsRef.current;
            if (!group || !track || !fill || !glowWide || !glowTight || width <= 0 || height <= 0) return;

            const pathLength = track.getTotalLength();
            if (pathLength <= 0) return;

            const ar = aboveRatio || 0;
            const br = belowRatio || 0;
            const scrollRange = 1 - ar - br;
            const mappedT = ar + Math.max(0, Math.min(1, progress)) * scrollRange;
            const point = track.getPointAtLength(mappedT * pathLength);
            const cx = centerX || width / 2;
            const cy = centerY || height / 2;

            group.setAttribute('transform', `translate(${cx - point.x} ${cy - point.y})`);

            const fillStart = ar * pathLength;
            const fillLen = (mappedT - ar) * pathLength;
            fill.setAttribute('stroke-dasharray', `${fillLen} ${pathLength}`);
            fill.setAttribute('stroke-dashoffset', String(-fillStart));

            const trailLen = Math.min(
                fillLen,
                Math.max(NEON_TRAIL_MIN_LENGTH, pathLength * NEON_TRAIL_LENGTH_RATIO),
            );
            const trailStart = Math.max(fillStart, mappedT * pathLength - trailLen);
            glowWide.setAttribute('stroke-dasharray', `${trailLen} ${pathLength}`);
            glowWide.setAttribute('stroke-dashoffset', String(-trailStart));
            glowTight.setAttribute('stroke-dasharray', `${trailLen * 0.62} ${pathLength}`);
            glowTight.setAttribute('stroke-dashoffset', String(-(mappedT * pathLength - trailLen * 0.62)));

            /* Dim track only between current progress and the path end. */
            const endT = 1 - br;
            const trackStart = mappedT * pathLength;
            const trackEnd = endT * pathLength;
            const trackLen = Math.max(0, trackEnd - trackStart);
            track.setAttribute('stroke-dasharray', `${trackLen} ${pathLength}`);
            track.setAttribute('stroke-dashoffset', String(-trackStart));
        };

        const applyPlaneTransform = (y) => {
            gsap.set(plane, {
                y,
                force3D: true,
                transformOrigin: '50% 0%',
            });
        };

        const measurePlaneCenterRange = () => {
            if (!planeViewport || cards.length === 0) return null;

            applyPlaneTransform(0);

            const laneCenter = planeViewport.clientHeight / 2;
            const yForCenter = cards.map((card) => {
                const cardCenter = card.offsetTop + card.offsetHeight / 2;
                return laneCenter - cardCenter;
            });

            return {
                startY: yForCenter[0],
                endY: yForCenter[yForCenter.length - 1],
            };
        };

        const killTimeline = () => {
            timelineRef.current?.scrollTrigger?.kill(true);
            timelineRef.current?.kill();
            timelineRef.current = null;
        };

        const buildTimeline = () => {
            killTimeline();

            if (!updateTrackerGeometry()) return false;

            if (cards[0]) {
                gsap.set(cards[0], { scale: 1, opacity: 1, force3D: true });
            }
            if (cards.length > 1) {
                gsap.set(cards.slice(1), { scale: 0.92, opacity: 0.72, force3D: true });
            } else {
                gsap.set(cards, { scale: 0.92, opacity: 0.72, force3D: true });
            }

            const centerRange = measurePlaneCenterRange();
            if (!centerRange) return false;

            const travelPx = Math.abs(centerRange.endY - centerRange.startY);
            const pinScrollDistance = Math.max(
                Math.round(travelPx + (getViewportHeight() * PIN_SCROLL_BUFFER_VH) / 100),
                Math.round(getViewportHeight() * 0.5),
            );

            applyPlaneTransform(centerRange.startY);
            gsap.set(header, { autoAlpha: 1, y: 0 });
            gsap.set(glow, { autoAlpha: 0 });
            alignPathAtProgress(0);

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: `+=${pinScrollDistance}`,
                    pin: true,
                    pinSpacing: true,
                    pinType: 'transform',
                    scrub: PINNED_SECTION_SCRUB,
                    anticipatePin: 0,
                    preventOverlaps: false,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        alignPathAtProgress(self.progress);
                    },
                    onEnter: (self) => {
                        if (self.progress <= 0.01) {
                            applyPlaneTransform(centerRange.startY);
                            alignPathAtProgress(0);
                        }
                    },
                    onLeaveBack: () => {
                        applyPlaneTransform(centerRange.startY);
                        alignPathAtProgress(0);
                    },
                },
                defaults: { ease: 'none', force3D: true },
            });

            tl.fromTo(
                plane,
                { y: centerRange.startY, transformOrigin: '50% 0%' },
                {
                    y: centerRange.endY,
                    transformOrigin: '50% 0%',
                    duration: 1,
                    immediateRender: false,
                },
                0,
            )
                .to(glow, { autoAlpha: 0.22, duration: 1 }, 0)
                .to(header, { autoAlpha: 0, y: -28, duration: 0.18, ease: 'power1.out' }, 0.04);

            if (totalSteps > 1) {
                cards.forEach((card, index) => {
                    if (index === 0) return;

                    const center = index / (totalSteps - 1);
                    const blend = CARD_EMPHASIS_BLEND;

                    tl.to(
                        card,
                        { scale: 1, opacity: 1, duration: blend, ease: 'power2.out' },
                        Math.max(0, center - blend * 0.35),
                    );

                    if (index > 0) {
                        tl.to(
                            cards[index - 1],
                            { scale: 0.92, opacity: 0.72, duration: blend, ease: 'power2.in' },
                            center - blend * 0.15,
                        );
                    }

                    if (index < totalSteps - 1) {
                        tl.to(
                            card,
                            { scale: 0.92, opacity: 0.72, duration: blend, ease: 'power2.in' },
                            center + blend * 0.35,
                        );
                    }
                });
            } else if (cards[0]) {
                tl.to(cards[0], { scale: 1, opacity: 1, duration: 0.12, ease: 'power2.out' }, 0);
            }

            timelineRef.current = tl;
            return true;
        };

        let attempts = 0;
        let refreshTimer = null;

        const tryBuild = () => {
            if (buildTimeline()) {
                ScrollTrigger.refresh();
                scheduleScrollTriggerRefresh(120);
                window.dispatchEvent(new CustomEvent('scene-pin-ready', { detail: { scene: 'method' } }));
                return;
            }
            if (attempts > 40) {
                scheduleScrollTriggerRefresh(0);
                return;
            }
            attempts += 1;
            requestAnimationFrame(tryBuild);
        };

        const ctx = gsap.context(() => {
            tryBuild();
        }, section);

        const refresh = () => {
            attempts = 0;
            tryBuild();
        };

        const scheduleRefresh = () => {
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = setTimeout(refresh, 160);
        };

        const onUpstreamPinReady = (event) => {
            if (event?.detail?.scene === 'classes') scheduleRefresh();
        };

        const onViewportChange = () => scheduleRefresh();

        window.addEventListener('resize', scheduleRefresh);
        window.addEventListener('app-vh-change', scheduleRefresh);
        window.addEventListener('scene-pin-ready', onUpstreamPinReady);
        window.visualViewport?.addEventListener('resize', onViewportChange);
        window.visualViewport?.addEventListener('scroll', onViewportChange);

        const sectionResizeObserver = new ResizeObserver(() => scheduleRefresh());
        if (sectionContentRef.current) sectionResizeObserver.observe(sectionContentRef.current);
        if (planeViewport) sectionResizeObserver.observe(planeViewport);

        const refreshId = setTimeout(refresh, 600);
        const refreshMid = setTimeout(refresh, 1400);
        const refreshLate = setTimeout(refresh, 2600);
        const refreshFinal = setTimeout(refresh, 4000);

        return () => {
            clearTimeout(refreshId);
            clearTimeout(refreshMid);
            clearTimeout(refreshLate);
            clearTimeout(refreshFinal);
            if (refreshTimer) clearTimeout(refreshTimer);
            sectionResizeObserver.disconnect();
            window.removeEventListener('resize', scheduleRefresh);
            window.removeEventListener('app-vh-change', scheduleRefresh);
            window.removeEventListener('scene-pin-ready', onUpstreamPinReady);
            window.visualViewport?.removeEventListener('resize', onViewportChange);
            window.visualViewport?.removeEventListener('scroll', onViewportChange);
            killTimeline();
            ctx.revert();
        };
    }, [bp, stackGapPx]);

    return (
        <section
            ref={ref}
            className="scene scene-pinned scene-method-soft relative z-[1] bg-background"
            aria-label="The Method"
            data-testid="scene-method"
        >
            <div
                ref={sectionContentRef}
                className="relative flex h-full min-h-0 w-full flex-col overflow-visible"
            >
                <div className="pointer-events-none absolute inset-0 pattern-islamic opacity-30" />

                <div
                    ref={glowRef}
                    className="pointer-events-none absolute inset-0 opacity-0"
                >
                    <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/45 blur-[140px] max-lg:perf-soft-blur" />
                </div>

                <div className="method-scene-shell relative z-10 flex min-h-0 flex-1 flex-col overflow-visible px-5 pb-6 pt-24 max-md:px-4 sm:px-8 sm:pt-28 lg:px-14 lg:pb-8 lg:pt-28">
                    <div
                        ref={trackerOuterRef}
                        className="method-tracker-column pointer-events-none relative h-full w-full md:absolute md:inset-y-0 md:w-[5.5rem] lg:w-[6rem]"
                        style={{
                            right: `calc(50% + 18rem + ${TRACKER_CARD_GAP})`,
                        }}
                    >
                        <div
                            ref={trackerContainerRef}
                            className="relative h-full min-h-full w-full"
                            aria-hidden
                        >
                            <svg
                                ref={trackerSvgRef}
                                overflow="visible"
                                className="method-tracker-svg pointer-events-none absolute inset-0 h-full w-full"
                                preserveAspectRatio="xMidYMid meet"
                            >
                                <defs>
                                    <filter id="method-neon-trail" x="-80%" y="-80%" width="260%" height="260%">
                                        <feGaussianBlur stdDeviation="6" result="blurWide" />
                                        <feGaussianBlur stdDeviation="2.2" in="SourceGraphic" result="blurTight" />
                                        <feMerge>
                                            <feMergeNode in="blurWide" />
                                            <feMergeNode in="blurTight" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                    <filter id="method-neon-dot" x="-120%" y="-120%" width="340%" height="340%">
                                        <feGaussianBlur stdDeviation="5" result="dotGlow" />
                                        <feMerge>
                                            <feMergeNode in="dotGlow" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>
                                <g ref={trackerPathGroupRef}>
                                    <path
                                        ref={trackerTrackRef}
                                        fill="none"
                                        stroke="hsl(154 42% 31%)"
                                        strokeOpacity="0.22"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        ref={trackerGlowWideRef}
                                        className="method-tracker-neon method-tracker-neon--wide"
                                        fill="none"
                                        stroke="hsl(151 100% 55%)"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        filter="url(#method-neon-trail)"
                                    />
                                    <path
                                        ref={trackerGlowTightRef}
                                        className="method-tracker-neon method-tracker-neon--tight"
                                        fill="none"
                                        stroke="hsl(157 90% 44%)"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        ref={trackerFillRef}
                                        fill="none"
                                        stroke="hsl(157 72% 39%)"
                                        strokeOpacity="0.48"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </g>
                                <circle
                                    ref={trackerDotRef}
                                    fill="hsl(var(--gold))"
                                    stroke="hsl(var(--primary))"
                                    className="method-tracker-dot"
                                    filter="url(#method-neon-dot)"
                                    data-testid="method-tracker-dot"
                                />
                            </svg>
                        </div>
                    </div>

                    <header ref={headerRef} className="method-scene-header mb-6 w-full shrink-0">
                        <h2 className="method-heading mx-auto max-w-[60.5rem] text-center font-display font-extrabold uppercase leading-[0.95] text-foreground">
                            <span className="block">UNDER MENTORSHIP OF</span>
                            <span className="block text-gold">FARIS AL HAMMADI</span>
                            <span className="block">YOU WILL</span>
                        </h2>
                    </header>

                    <div className="method-scene-body flex min-h-0 flex-1 justify-center">
                        <div className="relative mx-auto flex w-full max-w-2xl min-h-0 flex-1 flex-col px-1">
                            <div className="relative min-h-0 flex-1">
                            <div
                                ref={planeViewportRef}
                                className="relative h-full min-h-[220px] overflow-visible"
                                style={{ perspective: '1400px', perspectiveOrigin: '50% 50%' }}
                            >
                                <div className="pointer-events-none absolute left-1/2 top-0 w-full max-w-2xl -translate-x-1/2">
                                    <div
                                        ref={planeRef}
                                        className="pointer-events-auto flex w-full flex-col items-center will-change-transform"
                                        style={{ gap: `${stackGapPx}px` }}
                                    >
                                        {methodSteps.map((step, i) => (
                                            <StepCard
                                                key={step.n}
                                                ref={(el) => {
                                                    cardRefs.current[i] = el;
                                                }}
                                                step={step}
                                            />
                                        ))}
                                        <button
                                            type="button"
                                            onClick={openBooking}
                                            className="btn-power method-mentorship-cta inline-flex shrink-0 items-center justify-center"
                                            data-testid="method-mentorship-cta"
                                        >
                                            Book private mentorship
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene6Method;
