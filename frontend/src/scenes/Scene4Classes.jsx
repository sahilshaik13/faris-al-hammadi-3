import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Placeholder from '@/components/Placeholder';
import { withComingSoonThumbnails } from '@/lib/comingSoonCourses';
import {
    applyWebsiteCourseThumbnails,
    getCourseThumbnailPoolSnapshot,
    loadCourseThumbnailPool,
} from '@/lib/course-thumbnails';
import {
    countToWord,
    getCourseGuestUrl,
    getWebsiteCoursesSnapshot,
    loadWebsiteCourses,
    splitCourseTitle,
} from '@/lib/lmsCourses';
import { HORIZONTAL_PIN_SCRUB } from '@/lib/scrollConfig';
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import { getViewportHeight } from '@/lib/stableViewport';
import useBreakpoint from '@/hooks/useBreakpoint';

gsap.registerPlugin(ScrollTrigger);

const HOLD_VH = { mobile: 0.03, tablet: 0.04, desktop: 0.04 };
/** Less scroll input for the same horizontal travel — keeps handoff to Path tighter. */
const SCROLL_DISTANCE_RATIO = 0.55;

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
    const [thumbnailPool, setThumbnailPool] = useState(() => getCourseThumbnailPoolSnapshot() ?? {});

    const comingSoon = useMemo(
        () => withComingSoonThumbnails(thumbnailPool),
        [thumbnailPool],
    );
    const displayCourses = useMemo(() => {
        const live = applyWebsiteCourseThumbnails(courses, thumbnailPool);
        return [...live, ...comingSoon];
    }, [courses, comingSoon, thumbnailPool]);

    const activeCount = courses.length;
    const countWord = countToWord(activeCount);
    const thumbnailPoolKey = useMemo(
        () => Object.keys(thumbnailPool).sort().join(','),
        [thumbnailPool],
    );

    useEffect(() => {
        void loadCourseThumbnailPool()
            .then((pool) => {
                if (pool && Object.keys(pool).length > 0) setThumbnailPool(pool);
            })
            .catch(() => undefined);
    }, []);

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

        const getRightPadding = () =>
            Math.round(Math.max(16, Math.min(56, window.innerWidth * 0.045)));

        let cachedPinDistance = 0;

        const measureDistance = () => {
            gsap.set(track, { x: 0, force3D: true });
            void track.offsetWidth;

            const cards = track.querySelectorAll('[data-class-card]');
            const lastCard = cards[cards.length - 1];
            if (!lastCard) return 0;

            const visibleRight = window.innerWidth - getRightPadding();
            const trackLeft = track.getBoundingClientRect().left;
            const fromOffsets =
                lastCard.offsetLeft + lastCard.offsetWidth - (visibleRight - trackLeft);
            if (fromOffsets > 8) return Math.round(fromOffsets);

            const lastRight = lastCard.getBoundingClientRect().right;
            return Math.max(0, Math.round(lastRight - visibleRight));
        };

        const getHold = () => Math.round(getViewportHeight() * HOLD_VH[bp]);

        const updateFill = (horizontal) => {
            if (fill) fill.style.width = `${(horizontal * 100).toFixed(2)}%`;
        };

        const snapTrackEnd = () => {
            const dist = measureDistance();
            gsap.set(track, { x: -dist, force3D: true });
            updateFill(1);
        };

        const resetTrack = () => {
            gsap.set(track, { x: 0, force3D: true });
            updateFill(0);
        };

        const killTimeline = () => {
            if (timelineRef.current) {
                timelineRef.current.scrollTrigger?.kill(true);
                timelineRef.current.kill();
                timelineRef.current = null;
            }
        };

        let attempts = 0;
        let refreshTimer = null;
        let imageRefreshBound = false;

        const scheduleImageLoadRefresh = () => {
            if (imageRefreshBound) return;

            const images = track.querySelectorAll('img');
            if (images.length === 0) return;

            let pending = 0;
            images.forEach((img) => {
                if (img.complete) return;
                pending += 1;
            });
            if (pending === 0) return;

            imageRefreshBound = true;
            const onImageSettled = () => {
                pending -= 1;
                if (pending <= 0) scheduleRefresh();
            };

            images.forEach((img) => {
                if (img.complete) return;
                img.addEventListener('load', onImageSettled, { once: true });
                img.addEventListener('error', onImageSettled, { once: true });
            });
        };

        const buildTimeline = () => {
            killTimeline();

            const dist = measureDistance();
            const hold = getHold();
            const scrollTravel = Math.round(dist * SCROLL_DISTANCE_RATIO);
            const pinScrollDistance = Math.max(1, hold + scrollTravel);

            if (dist < 1) {
                cachedPinDistance = 0;
                return false;
            }

            cachedPinDistance = pinScrollDistance;

            const total = pinScrollDistance;
            const holdWeight = hold / total;
            const scrollWeight = scrollTravel / total;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: () => `+=${cachedPinDistance}`,
                    pin: true,
                    pinSpacing: true,
                    pinType: 'transform',
                    scrub: HORIZONTAL_PIN_SCRUB,
                    anticipatePin: 0,
                    preventOverlaps: false,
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
                        if (horizontal >= 0.999) snapTrackEnd();
                    },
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
                });

            timelineRef.current = tl;
            return true;
        };

        const tryBuild = () => {
            if (buildTimeline()) {
                /* Re-sync downstream pinned scenes (Path) after pin distance is known. */
                ScrollTrigger.refresh();
                scheduleScrollTriggerRefresh(120);
                scheduleImageLoadRefresh();
                window.dispatchEvent(new CustomEvent('scene-pin-ready', { detail: { scene: 'classes' } }));
                return;
            }
            if (attempts > 36) {
                scheduleScrollTriggerRefresh(0);
                return;
            }
            attempts += 1;
            requestAnimationFrame(tryBuild);
        };

        const refresh = () => {
            attempts = 0;
            cachedPinDistance = 0;
            tryBuild();
        };

        const scheduleRefresh = () => {
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = setTimeout(() => {
                refresh();
                scheduleScrollTriggerRefresh(120);
            }, 160);
        };

        const onViewportChange = () => scheduleRefresh();

        const ctx = gsap.context(() => {
            gsap.set(track, { x: 0, force3D: true });
            tryBuild();
        }, sectionRef);

        const resizeObserver = new ResizeObserver(() => scheduleRefresh());
        resizeObserver.observe(track);

        window.addEventListener('app-vh-change', scheduleRefresh);
        window.addEventListener('resize', scheduleRefresh);
        window.visualViewport?.addEventListener('resize', onViewportChange);
        window.visualViewport?.addEventListener('scroll', onViewportChange);

        // Cards/images may layout after first paint — retry pin timeline setup.
        const rebuildSoon = setTimeout(refresh, 400);
        const rebuildLater = setTimeout(refresh, 1200);
        const rebuildMobile =
            bp === 'mobile' ? setTimeout(refresh, 2400) : undefined;
        const rebuildFinal = setTimeout(refresh, 3600);

        return () => {
            clearTimeout(rebuildSoon);
            clearTimeout(rebuildLater);
            clearTimeout(rebuildFinal);
            if (rebuildMobile) clearTimeout(rebuildMobile);
            if (refreshTimer) clearTimeout(refreshTimer);
            resizeObserver.disconnect();
            window.removeEventListener('app-vh-change', scheduleRefresh);
            window.removeEventListener('resize', scheduleRefresh);
            window.visualViewport?.removeEventListener('resize', onViewportChange);
            window.visualViewport?.removeEventListener('scroll', onViewportChange);
            killTimeline();
            ctx.revert();
        };
    }, [bp, loading, displayCourses.length, thumbnailPoolKey]);

    return (
        <section
            ref={sectionRef}
            className="scene scene-pinned relative z-[1] bg-background flex flex-col overflow-hidden"
            aria-label="The Classes"
            data-testid="scene-classes"
        >
            <div className="absolute inset-0 pattern-islamic opacity-25 pointer-events-none" />

            <header className="classes-section-header relative z-30 shrink-0 px-[clamp(1rem,4vw,3rem)] pt-[clamp(3.5rem,10vw,5rem)] pb-1">
                <div className="font-arabic text-gold text-base sm:text-lg">الفصول</div>
                <h2 className="font-display font-bold text-foreground text-balance text-[clamp(1.75rem,6vw,2.5rem)] sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl leading-[0.88] mt-0.5 sm:mt-1">
                    {loading ? 'Loading ways to grow.' : `${countWord} Ways to Grow`}
                    <span className="block text-foreground/55 font-light">One direction.</span>
                </h2>
            </header>

            <div className="relative flex-1 min-h-0 w-full flex items-center overflow-hidden pt-1 sm:pt-2 pb-4 lg:pb-6">
                {loading ? (
                    <div className="pl-[5vw] flex gap-3 sm:gap-5">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] aspect-[3/4] max-h-[46vh] lg:max-h-[60vh] rounded-3xl bg-foreground/5 animate-pulse"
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
                        {displayCourses.map((course, i) => (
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
    const isComingSoon = Boolean(course.comingSoon);
    const href = isComingSoon ? undefined : getCourseGuestUrl(course.id);
    const hasThumbnail = Boolean(course.display_thumbnail_url);

    const cardClassName =
        'relative shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] xl:w-[26vw] aspect-[3/4] max-h-[46vh] sm:max-h-[52vh] md:max-h-[52vh] lg:max-h-[68vh] rounded-3xl overflow-hidden glass-card block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ' +
        (isComingSoon
            ? 'opacity-55 grayscale cursor-default pointer-events-none select-none'
            : 'group');

    const cardBody = (
        <>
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
                    <Placeholder
                        tone="tone-scholar"
                        label={isComingSoon ? 'Coming Soon' : course.title}
                        overlay={0.22}
                    />
                )}
            </div>

            <div
                className={
                    'absolute z-[4] pointer-events-none select-none font-display font-bold leading-[0.82] drop-shadow-[0_4px_28px_hsl(0_0%_0%_/_0.55)] right-0 bottom-[-0.06em] sm:right-1 md:right-2 md:bottom-[-0.1em] text-foreground/[0.32] transition-colors duration-700 ' +
                    (isComingSoon ? '' : 'group-hover:text-foreground/[0.42]')
                }
                style={{ fontSize: 'clamp(5.5rem, 22vw, 11rem)' }}
                aria-hidden
            >
                {cardNum}
            </div>

            <div className="absolute inset-0 z-[5] flex flex-col justify-end p-5 sm:p-6 md:p-7 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none">
                <h3 className="font-display font-bold text-foreground text-xl sm:text-2xl lg:text-3xl leading-[0.92] uppercase mt-2">
                    {isComingSoon ? (
                        'Coming Soon'
                    ) : (
                        <>
                            {primary}
                            {secondary ? (
                                <span className="block text-foreground/85">{secondary}</span>
                            ) : null}
                        </>
                    )}
                </h3>
            </div>

            <div
                className={
                    'absolute inset-0 ring-1 ring-inset ring-[hsl(0_0%_100%/0.06)] transition-all duration-700 ease-cinematic rounded-3xl pointer-events-none ' +
                    (isComingSoon ? '' : 'group-hover:ring-primary/40')
                }
            />
        </>
    );

    if (isComingSoon) {
        return (
            <div
                className={cardClassName}
                data-testid={`class-card-${course.id}`}
                data-class-card
                aria-label="Coming soon"
            >
                {cardBody}
            </div>
        );
    }

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cardClassName}
            data-testid={`class-card-${course.id}`}
            data-class-card
            aria-label={`Open ${course.title} in the learning platform`}
        >
            {cardBody}
        </a>
    );
};

export default Scene4Classes;
