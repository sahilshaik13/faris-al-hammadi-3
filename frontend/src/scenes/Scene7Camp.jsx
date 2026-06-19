import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Placeholder from '@/components/Placeholder';
import BorderGlow from '@/components/BorderGlow';
import { retreatGallery, retreatSection } from '@/lib/data';

const RETREAT_GLOW = {
    glowColor: '146 50 36',
    backgroundColor: 'rgba(10,10,10,0.6)',
    borderRadius: 16,
    colors: ['#10b981', '#047857', '#064e3b'],
};

gsap.registerPlugin(ScrollTrigger);

export const Scene7Camp = () => {
    const sectionRef = useRef(null);
    const bgRef = useRef(null);
    const headlineRef = useRef(null);
    const cardsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (bgRef.current) {
                gsap.fromTo(
                    bgRef.current,
                    { scale: 1.08 },
                    {
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    },
                );
            }

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                    end: 'top 20%',
                    scrub: 0.6,
                },
            });

            if (headlineRef.current) {
                tl.from(headlineRef.current.children, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power2.out',
                    immediateRender: false,
                });
            }

            if (cardsRef.current) {
                gsap.from(cardsRef.current.children, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.12,
                    ease: 'power2.out',
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: 'top 90%',
                        end: 'top 30%',
                        scrub: 0.6,
                    },
                });
            }
        }, sectionRef);

        const refreshId = setTimeout(() => ScrollTrigger.refresh(), 400);
        const refreshLate = setTimeout(() => ScrollTrigger.refresh(), 1200);

        return () => {
            clearTimeout(refreshId);
            clearTimeout(refreshLate);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="scene scene-retreat bg-gradient-retreat-sky relative overflow-visible desktop:overflow-visible"
            aria-label="The Retreat"
            data-testid="scene-retreat"
        >
            <div ref={bgRef} className="absolute inset-0 will-change-transform">
                <Placeholder
                    tone="tone-outdoor"
                    label="Image 13 — Retreat at dusk (sky)"
                    overlay={0.28}
                    showGrain={false}
                    objectPosition="center 35%"
                    eager
                />
                <div
                    className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/55 via-black/15 to-black/75"
                    aria-hidden
                />
            </div>

            <div className="relative z-20 flex min-h-[var(--app-vh,100vh)] flex-col px-3 pt-4 pb-10 sm:min-h-full sm:px-6 sm:pt-8 sm:pb-16 md:px-10 md:pt-12 md:pb-6 desktop:min-h-[100vh] desktop:px-16 desktop:pb-10 desktop:pt-10">
                <div
                    ref={headlineRef}
                    className="grid grid-cols-1 items-start gap-3 lg:grid-cols-[1fr_auto] lg:gap-8"
                >
                    <div>
                        <div className="mb-3 inline-block rounded-md bg-primary/20 px-3 py-1 font-display text-[0.58rem] font-medium uppercase tracking-[0.22em] text-primary sm:text-[0.65rem]">
                            {retreatSection.badge}
                        </div>
                        <h2 className="font-bebas text-[clamp(2rem,7vw,5rem)] font-normal uppercase leading-[0.85] tracking-[0.038em] text-foreground">
                            {retreatSection.title}
                            <br />
                            <span className="text-primary">{retreatSection.titleAccent}</span>
                        </h2>
                        <p className="mt-3 max-w-xl font-display text-sm leading-relaxed text-foreground/70 sm:text-base lg:max-w-lg">
                            {retreatSection.description}
                        </p>
                    </div>

                    <p className="font-arabic text-[clamp(1.6rem,5vw,3.5rem)] leading-none text-foreground/35 lg:self-end lg:text-right">
                        {retreatSection.arabic}
                    </p>
                </div>

                <div className="flex min-h-0 w-full flex-1 flex-col justify-stretch overflow-visible pt-2 sm:pt-0 desktop:flex desktop:items-center desktop:justify-center desktop:py-6">
                    <div
                        ref={cardsRef}
                        className="retreat-gallery-carousel retreat-carousel w-full flex-1 desktop:mx-auto desktop:w-auto desktop:max-w-[min(96vw,92rem)] desktop:flex-none"
                        role="list"
                        aria-label="Retreat gallery"
                    >
                        {retreatGallery.map((item) => (
                            <article
                                key={item.title}
                                className="retreat-carousel-slide h-full min-h-0"
                                role="listitem"
                                data-testid={`retreat-gallery-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                                <BorderGlow
                                    {...RETREAT_GLOW}
                                    className="retreat-gallery-card h-full w-full text-left"
                                    animated={false}
                                >
                                    <Placeholder
                                        label={item.imageLabel}
                                        alt={item.alt}
                                        overlay={0.32}
                                        objectPosition={item.objectPosition}
                                        showGrain
                                        className="h-full w-full"
                                    />
                                    <div
                                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                                        aria-hidden
                                    />
                                    <div className="absolute inset-x-0 bottom-0 z-[4] p-3 sm:p-3 md:p-4 desktop:p-5">
                                        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-foreground sm:text-xs desktop:text-sm">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 font-display text-[0.7rem] leading-snug text-foreground/80 sm:text-[0.65rem] md:text-xs desktop:text-sm">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </BorderGlow>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene7Camp;
