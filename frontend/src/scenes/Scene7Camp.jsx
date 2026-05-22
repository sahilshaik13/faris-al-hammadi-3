import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Placeholder from '@/components/Placeholder';
import { retreatGallery } from '@/lib/data';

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
            className="scene scene-retreat bg-gradient-retreat-sky relative overflow-hidden desktop:overflow-visible"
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

            <div className="relative z-20 flex min-h-full flex-col px-4 pt-4 pb-16 sm:px-6 sm:pt-8 sm:pb-16 md:px-10 md:pt-12 md:pb-6 desktop:min-h-[100vh] desktop:px-16 desktop:pb-10 desktop:pt-10">
                <div
                    ref={headlineRef}
                    className="grid grid-cols-1 items-start gap-3 lg:grid-cols-[1fr_auto] lg:gap-8"
                >
                    <div>
                        <div className="mb-3 inline-block rounded-md bg-primary/20 px-3 py-1 font-display text-[0.58rem] font-medium uppercase tracking-[0.22em] text-primary sm:text-[0.65rem]">
                            Beyond the Screen
                        </div>
                        <h2 className="font-bebas text-[clamp(2rem,7vw,5rem)] font-normal uppercase leading-[0.85] tracking-[0.038em] text-foreground">
                            RETREAT
                            <br />
                            <span className="text-primary">WITH FARIS.</span>
                        </h2>
                    </div>

                    <p className="font-arabic text-[clamp(1.6rem,5vw,3.5rem)] leading-none text-foreground/35 lg:self-end lg:text-right">
                        خلوة مع فارس
                    </p>
                </div>

                <div className="min-h-2 flex-1" />

                <div
                    ref={cardsRef}
                    className="retreat-gallery grid w-full grid-cols-2 gap-2 sm:gap-2.5 md:gap-3 lg:grid-cols-4 lg:gap-4"
                    role="list"
                    aria-label="Retreat gallery"
                >
                    {retreatGallery.map((item) => (
                        <article
                            key={item.title}
                            className="retreat-gallery-card group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 sm:aspect-[4/5] desktop:aspect-[4/5] desktop:max-h-[42vh]"
                            role="listitem"
                            data-testid={`retreat-gallery-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                            <Placeholder
                                label={item.imageLabel}
                                tone={item.tone}
                                overlay={0.32}
                                objectPosition={item.objectPosition}
                                showGrain
                                className="absolute inset-0 h-full w-full"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none"
                                aria-hidden
                            />
                            <div className="absolute inset-x-0 bottom-0 z-[4] p-2.5 sm:p-3 md:p-4">
                                <h3 className="font-display text-[0.58rem] font-bold uppercase tracking-wider text-foreground sm:text-xs">
                                    {item.title}
                                </h3>
                                <p className="mt-0.5 font-display text-[0.55rem] leading-snug text-foreground/75 sm:text-[0.65rem] md:text-xs">
                                    {item.subtitle}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Scene7Camp;
