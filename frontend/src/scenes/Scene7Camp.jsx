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
            className="scene scene-retreat scene-retreat-soft bg-gradient-retreat-sky relative overflow-visible desktop:overflow-visible"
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
                    className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/72 via-black/20 to-black/75"
                    aria-hidden
                />
            </div>

            <div className="relative z-20 flex min-h-[var(--app-vh,100vh)] flex-col px-3 pt-10 pb-10 sm:min-h-full sm:px-6 sm:pt-14 sm:pb-16 md:px-10 md:pt-20 md:pb-6 desktop:min-h-[100vh] desktop:px-16 desktop:pb-10 desktop:pt-24">
                <div ref={headlineRef} className="flex flex-col items-center gap-3 text-center">
                    <div className="retreat-heading-line flex w-full flex-col items-center justify-center gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                        <h2 className="font-bebas text-[clamp(2rem,7vw,4.375rem)] font-normal uppercase leading-[0.85] tracking-[0.038em] text-foreground lg:text-left">
                            {retreatSection.title}
                            <br />
                            <span className="text-primary">{retreatSection.titleAccent}</span>
                        </h2>
                        <p className="font-arabic text-[clamp(2rem,6vw,3.625rem)] font-bold uppercase leading-[0.85] tracking-[0.02em] text-foreground lg:text-right">
                            خلوة
                            <br />
                            <span className="text-primary">مع فارس</span>
                        </p>
                    </div>

                    <p className="max-w-[750px] text-center font-display text-sm leading-relaxed text-white sm:text-base">
                        {retreatSection.description}
                    </p>
                </div>

                <div className="flex min-h-0 w-full flex-1 flex-col justify-stretch overflow-visible pt-2 sm:pt-0 desktop:flex desktop:items-center desktop:justify-center desktop:py-6">
                    <div
                        ref={cardsRef}
                        className="retreat-gallery-carousel retreat-carousel w-full flex-1 desktop:mx-auto desktop:w-full desktop:max-w-[min(98vw,98rem)] desktop:flex-none"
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
                                            overlay={0.12}
                                            objectPosition={item.objectPosition}
                                            showGrain
                                            className="h-full w-full"
                                        >
                                            <div
                                                className={`retreat-activity-label ${
                                                    item.title === 'Archery'
                                                        ? 'retreat-activity-label--ribbon'
                                                        : 'retreat-activity-label--corner'
                                                }`}
                                            >
                                                {item.title}
                                            </div>
                                        </Placeholder>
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
