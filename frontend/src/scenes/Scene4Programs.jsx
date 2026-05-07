import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 4 — The Programs (horizontal pinned scroll).
 * GSAP-driven: section is pinned in view while a horizontal track translates.
 * The total scroll distance equals the track overflow plus a small tail so the
 * last card sits cleanly inside the viewport before the pin releases.
 *
 * Layout:
 *   • A dedicated header band at the top (auto-height) carries the scene tag,
 *     Arabic title and "Five paths. One direction." headline.
 *   • The horizontal track lives in the remaining flex-1 region, so cards can
 *     never run underneath the headline regardless of viewport size.
 */
export const Scene4Programs = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const progressFillRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            const section = sectionRef.current;
            const fill = progressFillRef.current;
            if (!track || !section) return;

            const getDistance = () => {
                const cards = track.querySelectorAll('[data-program-card]');
                const lastCard = cards[cards.length - 1];
                if (!lastCard) return 0;

                const vw = window.innerWidth;
                const rightPadding = vw >= 1024 ? 56 : vw >= 768 ? 40 : 20;
                const lastRightWithinTrack = lastCard.offsetLeft + lastCard.offsetWidth;
                const visibleRightTarget = vw - rightPadding;
                return Math.max(0, lastRightWithinTrack - visibleRightTarget);
            };

            const tween = gsap.to(track, {
                x: () => -getDistance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: () => `+=${Math.ceil(getDistance())}`,
                    scrub: true,
                    pin: true,
                    anticipatePin: 1,
                    fastScrollEnd: true,
                    onUpdate: (self) => {
                        if (fill) fill.style.width = `${(self.progress * 100).toFixed(2)}%`;
                    },
                    onLeave: () => {
                        if (fill) fill.style.width = '100%';
                        gsap.set(track, { x: -getDistance() });
                    },
                    onLeaveBack: () => {
                        if (fill) fill.style.width = '0%';
                        gsap.set(track, { x: 0 });
                    },
                    invalidateOnRefresh: true,
                },
            });

            return () => tween.scrollTrigger?.kill();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-background flex flex-col"
            style={{ height: '100vh' }}
            aria-label="The Programs"
            data-testid="scene-programs"
        >
            <div className="absolute inset-0 pattern-islamic opacity-25 pointer-events-none" />

            {/* Header band — sits ABOVE the track, never overlaps cards */}
            <header className="relative z-30 flex items-end justify-between gap-4 px-5 md:px-12 pt-20 sm:pt-24 md:pt-28 pb-3 md:pb-4">
                <div className="max-w-[26rem] md:max-w-[34rem]">
                    <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                        04 · The Programs
                    </div>
                    <div className="font-arabic text-gold text-sm sm:text-base md:text-lg mt-1">
                        البرامج
                    </div>
                    <h2 className="font-display font-bold text-foreground text-xl sm:text-2xl md:text-3xl lg:text-[2.6rem] leading-[0.95] mt-1.5">
                        Five paths.
                        <span className="block text-foreground/55 font-light">
                            One direction.
                        </span>
                    </h2>
                </div>
                <div className="hidden sm:flex items-center gap-2 font-display text-[0.55rem] md:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 pb-2 shrink-0">
                    <span className="block w-6 md:w-8 h-px bg-foreground/30" />
                    Scroll → Horizontal
                </div>
            </header>

            {/* Horizontal track (pinned by GSAP) — flex-1 means it occupies all
                remaining vertical space below the header band */}
            <div className="relative flex-1 min-h-0 w-full flex items-center overflow-hidden pb-10">
                <div
                    ref={trackRef}
                    data-track
                    className="flex gap-4 sm:gap-6 md:gap-8 lg:gap-10 pl-[5vw] pr-[8vw] md:pr-[9vw] will-change-transform"
                >
                    {programs.map((p, i) => (
                        <ProgramCard key={p.id} p={p} index={i} />
                    ))}
                </div>
            </div>

            {/* Bottom progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground/8 z-30">
                <div ref={progressFillRef} className="h-full bg-primary shadow-glow w-0" />
            </div>

            {/* Counter */}
            <div className="absolute bottom-5 right-5 md:right-12 z-30 font-display text-[0.65rem] md:text-[0.7rem] tracking-[0.3em] uppercase text-foreground/55">
                {programs.length} Programs
            </div>
        </section>
    );
};

const ProgramCard = ({ p, index }) => (
    <article
        className="relative shrink-0 w-[78vw] sm:w-[54vw] md:w-[42vw] lg:w-[34vw] xl:w-[30vw] aspect-[3/4] max-h-[68vh] rounded-3xl overflow-hidden glass-card group"
        data-testid={`program-card-${p.id}`}
        data-program-card
    >
        <Placeholder tone={p.tone} label={p.imageLabel} overlay={0.5} />

        {/* Decorative giant index */}
        <div
            className="absolute -right-2 -bottom-6 md:right-2 md:-bottom-10 font-display font-bold text-foreground/[0.05] leading-[0.85] pointer-events-none select-none"
            style={{ fontSize: '14vw' }}
        >
            {String(index + 1).padStart(2, '0')}
        </div>

        <div className="absolute inset-0 z-[5] flex flex-col justify-between p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-between">
                <span className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.35em] text-sage uppercase">
                    {p.number}
                </span>
                <span className="font-arabic text-gold text-sm sm:text-base">
                    {p.arabic}
                </span>
            </div>

            <div>
                <h3 className="font-display font-bold text-foreground text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[0.92]">
                    {p.title}
                    <span className="block text-foreground/85">
                        {p.subtitle}
                    </span>
                </h3>
                <p className="text-foreground/70 text-[0.7rem] sm:text-xs md:text-sm mt-2 sm:mt-3 max-w-sm leading-relaxed">
                    {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                    {p.tags.map((t) => (
                        <span
                            key={t}
                            className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.2em] uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-[hsl(0_0%_100%/0.18)] text-foreground/75"
                        >
                            {t}
                        </span>
                    ))}
                </div>
                <button className="mt-4 sm:mt-5 inline-flex items-center gap-2 font-display font-semibold text-sage text-[0.7rem] sm:text-xs md:text-sm tracking-wide hover:text-foreground transition-colors group/btn">
                    Explore Program
                    <ArrowRight
                        size={14}
                        className="transition-transform group-hover/btn:translate-x-1"
                    />
                </button>
            </div>
        </div>
        <div className="absolute inset-0 ring-1 ring-inset ring-[hsl(0_0%_100%/0.06)] group-hover:ring-primary/40 transition-all duration-700 ease-cinematic rounded-3xl pointer-events-none" />
    </article>
);

export default Scene4Programs;
