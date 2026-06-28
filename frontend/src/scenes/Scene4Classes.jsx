import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Placeholder from '@/components/Placeholder';
import {
    countToWord,
    getCourseGuestUrl,
    getWebsiteCoursesSnapshot,
    loadWebsiteCourses,
    splitCourseTitle,
} from '@/lib/lmsCourses';
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import { getViewportHeight } from '@/lib/stableViewport';
import useBreakpoint from '@/hooks/useBreakpoint';

gsap.registerPlugin(ScrollTrigger);

const HOLD_VH = { mobile: 0.06, tablet: 0.08, desktop: 0.08 };
const BUFFER_VH = { mobile: 0.14, tablet: 0.1, desktop: 0.1 };

export const Scene4Classes = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const progressFillRef = useRef(null);
    const timelineRef = useRef(null);
    const bp = useBreakpoint();

    const initialCourses = getWebsiteCoursesSnapshot() ?? [];
    const [courses, setCourses] = useState(initialCourses);
    const [loading, setLoading] = useState(initialCourses.length === 0);
    const [fetchError, setFetchError] = useState('');

    const activeCount = courses.length;
    const countWord = countToWord(activeCount);

    useEffect(() => {
        const snapshot = getWebsiteCoursesSnapshot() ?? [];
        if (snapshot.length > 0) {
            setCourses(snapshot);
            setLoading(false);
            void loadWebsiteCourses({ silent: true })
                .then((items) => {
                    if (items.length > 0) setCourses(items);
                })
                .catch(() => undefined);
            return undefined;
        }

        let cancelled = false;

        const hydrate = async () => {
            try {
                const items = await loadWebsiteCourses();
                if (!cancelled) {
                    setCourses(items);
                    setFetchError('');
                }
            } catch (err) {
                if (!cancelled) {
                    setFetchError(err instanceof Error ? err.message : 'Could not load courses');
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        void hydrate();

        return () => {
            cancelled = true;
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;
        const fill = progressFillRef.current;
        if (!section || !track || loading) return;

        const getRightPadding = () => {
            const vw = window.innerWidth;
            if (vw <= 767) return 16;
            if (vw >= 1024) return 56;
            if (vw >= 768) return 40;
            return 20;
        };

        const getDistance = () => {
            void track.offsetWidth;

            const cards = track.querySelectorAll('[data-class-card]');
            const lastCard = cards[cards.length - 1];
            const vw = window.innerWidth;
            const rightPadding = getRightPadding();
            const visibleRight = vw - rightPadding;

            if (lastCard) {
                const fromOffsets = lastCard.offsetLeft + lastCard.offsetWidth - visibleRight;
                if (fromOffsets > 8) return Math.round(fromOffsets);
            }

            const trackWidth = track.scrollWidth;
            if (trackWidth > vw) {
                return Math.round(trackWidth - visibleRight);
            }

            return 0;
        };

        const getHold = () => Math.round(getViewportHeight() * HOLD_VH[bp]);
        const getEndBuffer = () => Math.round(getViewportHeight() * BUFFER_VH[bp]);

        const updateFill = (horizontal) => {
            if (fill) fill.style.width = `${(horizontal * 100).toFixed(2)}%`;
        };

        const snapTrackEnd = () => {
            const dist = getDistance();
            gsap.set(track, { x: -dist, force3D: true });
            updateFill(1);
        };

        const resetTrack = () => {
            gsap.set(track, { x: 0, force3D: true });
            updateFill(0);
        };

        const killTimeline = () => {
            if (timelineRef.current) {
                timelineRef.current.scrollTrigger?.kill();
                timelineRef.current.kill();
                timelineRef.current = null;
            }
        };

        let attempts = 0;
        let refreshTimer = null;

        const buildTimeline = () => {
            killTimeline();

            const dist = getDistance();
            const hold = getHold();
            const endBuffer = getEndBuffer();
            const scrollDistance = hold + dist + endBuffer;

            if (dist < 1) return false;

            const total = scrollDistance || 1;
            const holdWeight = hold / total;
            const scrollWeight = dist / total;
            const bufferWeight = endBuffer / total;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: () => `+=${Math.ceil(scrollDistance)}`,
                    pin: true,
                    pinSpacing: true,
                    pinType: 'fixed',
                    scrub: true,
                    anticipatePin: 0,
                    fastScrollEnd: true,
                    invalidateOnRefresh: true,
                    onRefresh: (self) => {
                        if (self.progress >= 0.999) snapTrackEnd();
                    },
                    onUpdate: (self) => {
                        const holdEnd = holdWeight;
                        const scrollEnd = holdWeight + scrollWeight;
                        let horizontal = 0;
                        if (self.progress > holdEnd) {
                            horizontal = Math.min(
                                1,
                                (self.progress - holdEnd) / (scrollEnd - holdEnd || 1),
                            );
                        }
                        updateFill(horizontal);
                    },
                    onLeave: snapTrackEnd,
                    onLeaveBack: resetTrack,
                },
            });

            tl.to(track, { x: 0, duration: holdWeight, ease: 'none', force3D: true })
                .to(track, {
                    x: -dist,
                    duration: scrollWeight,
                    ease: 'none',
                    force3D: true,
                    roundProps: 'x',
                })
                .to(track, { x: -dist, duration: bufferWeight, ease: 'none', force3D: true });

            timelineRef.current = tl;
            return true;
        };

        const tryBuild = () => {
            if (buildTimeline()) {
                ScrollTrigger.refresh();
                return;
            }
            if (attempts > 24) {
                scheduleScrollTriggerRefresh(0);
                return;
            }
            attempts += 1;
            requestAnimationFrame(tryBuild);
        };

        const refresh = () => {
            attempts = 0;
            tryBuild();
        };

        const scheduleRefresh = () => {
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = setTimeout(refresh, 200);
        };

        const ctx = gsap.context(() => {
            gsap.set(track, { x: 0, force3D: true });
            tryBuild();
        }, sectionRef);

        const resizeObserver = new ResizeObserver(() => scheduleRefresh());
        resizeObserver.observe(track);

        window.addEventListener('app-vh-change', scheduleRefresh);
        window.addEventListener('resize', scheduleRefresh);

        // Cards/images may layout after first paint — retry pin timeline setup.
        const rebuildSoon = setTimeout(refresh, 500);
        const rebuildLater = setTimeout(refresh, 1400);

        return () => {
            clearTimeout(rebuildSoon);
            clearTimeout(rebuildLater);
            if (refreshTimer) clearTimeout(refreshTimer);
            resizeObserver.disconnect();
            window.removeEventListener('app-vh-change', scheduleRefresh);
            window.removeEventListener('resize', scheduleRefresh);
            killTimeline();
            ctx.revert();
        };
    }, [bp, loading, courses.length]);

    return (
        <section
            ref={sectionRef}
            className="scene scene-pinned relative z-[1] bg-background flex flex-col overflow-hidden"
            aria-label="The Classes"
            data-testid="scene-classes"
        >
            <div className="absolute inset-0 pattern-islamic opacity-25 pointer-events-none" />

            <header className="classes-section-header relative z-30 shrink-0 px-4 sm:px-8 md:px-12 pt-20 sm:pt-16 md:pt-20 pb-1 md:pb-2">
                <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                    05 · The Classes
                </div>
                <div className="font-arabic text-gold text-base sm:text-lg mt-1">الفصول</div>
                <h2 className="font-display font-bold text-foreground text-balance text-[clamp(1.75rem,6vw,2.5rem)] sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl leading-[0.88] mt-0.5 sm:mt-1">
                    {loading ? 'Loading paths.' : `${countWord} paths.`}
                    <span className="block text-foreground/55 font-light">One direction.</span>
                </h2>
            </header>

            <div className="relative flex-1 min-h-0 w-full flex items-center overflow-hidden pt-2 sm:pt-4 pb-8">
                {loading ? (
                    <div className="pl-[5vw] flex gap-3 sm:gap-5">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] aspect-[3/4] max-h-[46vh] rounded-3xl bg-foreground/5 animate-pulse"
                                aria-hidden
                            />
                        ))}
                    </div>
                ) : courses.length === 0 ? (
                    <div className="px-[5vw] text-foreground/55 font-display text-sm sm:text-base tracking-wide">
                        {fetchError || 'New classes are on the way. Check back soon.'}
                    </div>
                ) : (
                    <div
                        ref={trackRef}
                        data-track
                        className="flex gap-3 sm:gap-5 md:gap-7 pl-[5vw] pr-[6vw] sm:pr-[8vw] md:pr-[9vw] touch-pan-y"
                    >
                        {courses.map((course, i) => (
                            <ClassCard key={course.id} course={course} index={i} />
                        ))}
                    </div>
                )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground/8 z-30">
                <div ref={progressFillRef} className="h-full bg-primary shadow-glow w-0" />
            </div>
        </section>
    );
};

const ClassCard = ({ course, index }) => {
    const cardNum = String(index + 1).padStart(2, '0');
    const { primary, secondary } = splitCourseTitle(course.title);
    const href = getCourseGuestUrl(course.id);
    const hasThumbnail = Boolean(course.display_thumbnail_url);

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] xl:w-[26vw] aspect-[3/4] max-h-[46vh] sm:max-h-[52vh] md:max-h-[52vh] lg:max-h-[55vh] rounded-3xl overflow-hidden glass-card group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            data-testid={`class-card-${course.id}`}
            data-class-card
            aria-label={`Open ${course.title} in the learning platform`}
        >
            <div className="absolute inset-0">
                {hasThumbnail ? (
                    <>
                        <img
                            src={course.display_thumbnail_url}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="grain-only z-[3]" />
                        <div
                            className="absolute inset-0 z-[2] bg-black pointer-events-none"
                            style={{ opacity: 0.22 }}
                        />
                    </>
                ) : (
                    <Placeholder tone="tone-scholar" label={course.title} overlay={0.22} />
                )}
            </div>

            <div
                className="absolute z-[4] pointer-events-none select-none font-display font-bold leading-[0.82] drop-shadow-[0_4px_28px_hsl(0_0%_0%_/_0.55)] right-0 bottom-[-0.06em] sm:right-1 md:right-2 md:bottom-[-0.1em] text-foreground/[0.32] group-hover:text-foreground/[0.42] transition-colors duration-700"
                style={{ fontSize: 'clamp(5.5rem, 22vw, 11rem)' }}
                aria-hidden
            >
                {cardNum}
            </div>

            <div className="absolute inset-0 z-[5] flex flex-col justify-end p-5 sm:p-6 md:p-7 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none">
                <h3 className="font-display font-bold text-foreground text-xl sm:text-2xl lg:text-3xl leading-[0.92] uppercase mt-2">
                    {primary}
                    {secondary ? (
                        <span className="block text-foreground/85">{secondary}</span>
                    ) : null}
                </h3>
            </div>

            <div className="absolute inset-0 ring-1 ring-inset ring-[hsl(0_0%_100%/0.06)] group-hover:ring-primary/40 transition-all duration-700 ease-cinematic rounded-3xl pointer-events-none" />
        </a>
    );
};

export default Scene4Classes;
