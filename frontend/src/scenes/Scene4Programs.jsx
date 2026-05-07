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
 * The total scroll distance equals (frames - 1) viewports, so it feels tight
 * (no blank dead-space) and exits cleanly into Scene 5.
 */
export const Scene4Programs = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            if (!track) return;

            const distance = () => track.scrollWidth - window.innerWidth;

            const tween = gsap.to(track, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: () => `+=${distance()}`,
                    scrub: 0.6,
                    pin: true,
                    anticipatePin: 1,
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
            className="relative bg-background"
            style={{ height: '100vh' }}
            aria-label="The Programs"
            data-testid="scene-programs"
        >
            <div className="absolute inset-0 pattern-islamic opacity-25 pointer-events-none" />

            {/* Sticky section heading */}
            <div className="absolute top-20 md:top-24 left-5 md:left-12 z-30 max-w-md">
                <div className="font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                    04 · The Programs
                </div>
                <div className="font-arabic text-gold text-base md:text-xl mt-1">
                    البرامج
                </div>
                <h2 className="font-display font-bold text-foreground text-2xl sm:text-3xl md:text-5xl leading-[0.95] mt-2">
                    Five paths.
                    <span className="block text-foreground/55 font-light">
                        One direction.
                    </span>
                </h2>
            </div>

            <div className="absolute top-20 md:top-24 right-5 md:right-12 z-30 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 hidden sm:block">
                Scroll → Horizontal
            </div>

            {/* Horizontal track (pinned by GSAP) */}
            <div className="h-full w-full flex items-center overflow-hidden pt-44 sm:pt-48 lg:pt-56 pb-10">
                <div
                    ref={trackRef}
                    data-track
                    className="flex gap-5 sm:gap-7 md:gap-10 pl-[5vw] pr-[5vw] will-change-transform"
                >
                    {programs.map((p, i) => (
                        <ProgramCard key={p.id} p={p} index={i} />
                    ))}
                    <div className="shrink-0 w-[5vw] h-full" />
                </div>
            </div>

            {/* Bottom progress bar */}
            <ProgressBar sectionRef={sectionRef} />

            {/* Counter */}
            <div className="absolute bottom-6 right-5 md:right-12 z-30 font-display text-[0.7rem] tracking-[0.3em] uppercase text-foreground/55">
                {programs.length} Programs
            </div>
        </section>
    );
};

const ProgramCard = ({ p, index }) => (
    <article
        className="relative shrink-0 w-[80vw] sm:w-[58vw] md:w-[44vw] lg:w-[36vw] xl:w-[32vw] aspect-[3/4] max-h-[70vh] rounded-3xl overflow-hidden glass-card group"
        data-testid={`program-card-${p.id}`}
    >
        <Placeholder tone={p.tone} label={p.imageLabel} overlay={0.5} />

        {/* Decorative giant index */}
        <div
            className="absolute -right-2 -bottom-6 md:right-2 md:-bottom-10 font-display font-bold text-foreground/[0.05] leading-[0.85] pointer-events-none select-none"
            style={{ fontSize: '14vw' }}
        >
            {String(index + 1).padStart(2, '0')}
        </div>

        <div className="absolute inset-0 z-[5] flex flex-col justify-between p-5 sm:p-7 md:p-9">
            <div className="flex items-center justify-between">
                <span className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.35em] text-sage uppercase">
                    {p.number}
                </span>
                <span className="font-arabic text-gold text-base sm:text-lg">
                    {p.arabic}
                </span>
            </div>

            <div>
                <h3 className="font-display font-bold text-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.9]">
                    {p.title}
                    <span className="block text-foreground/85">
                        {p.subtitle}
                    </span>
                </h3>
                <p className="text-foreground/70 text-xs sm:text-sm md:text-base mt-3 sm:mt-4 max-w-sm leading-relaxed">
                    {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
                    {p.tags.map((t) => (
                        <span
                            key={t}
                            className="font-display text-[0.6rem] tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-[hsl(0_0%_100%/0.18)] text-foreground/75"
                        >
                            {t}
                        </span>
                    ))}
                </div>
                <button className="mt-5 sm:mt-6 inline-flex items-center gap-2 font-display font-semibold text-sage text-xs sm:text-sm tracking-wide hover:text-foreground transition-colors group/btn">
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

const ProgressBar = ({ sectionRef }) => {
    const fillRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(fillRef.current, {
                width: '100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: () => {
                        const tr = sectionRef.current?.querySelector('[data-track]');
                        // fallback: same range as the main pin
                        return `+=${(tr?.scrollWidth || window.innerWidth) - window.innerWidth}`;
                    },
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [sectionRef]);

    return (
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground/8 z-30">
            <div ref={fillRef} className="h-full bg-primary shadow-glow w-0" />
        </div>
    );
};

export default Scene4Programs;
