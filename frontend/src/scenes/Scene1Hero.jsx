import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';

const HERO_AUTOPLAY_MS = 5500;
const HERO_NAV_INACTIVITY_MS = 3000;

export const Scene1Hero = ({ onCTA }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const total = programs.length;
    const current = programs[currentIndex];
    const autoplayRef = useRef(null);
    const resumeTimeoutRef = useRef(null);

    const stopAutoplay = useCallback(() => {
        if (autoplayRef.current) {
            clearInterval(autoplayRef.current);
            autoplayRef.current = null;
        }
    }, []);

    const startAutoplay = useCallback(() => {
        stopAutoplay();
        autoplayRef.current = setInterval(() => {
            setCurrentIndex((p) => (p + 1) % total);
        }, HERO_AUTOPLAY_MS);
    }, [stopAutoplay, total]);

    const scheduleAutoplayResume = useCallback(() => {
        if (resumeTimeoutRef.current) {
            clearTimeout(resumeTimeoutRef.current);
        }
        resumeTimeoutRef.current = setTimeout(() => {
            resumeTimeoutRef.current = null;
            startAutoplay();
        }, HERO_NAV_INACTIVITY_MS);
    }, [startAutoplay]);

    const onManualCarouselNav = useCallback(
        (updater) => {
            stopAutoplay();
            setCurrentIndex(updater);
            scheduleAutoplayResume();
        },
        [scheduleAutoplayResume, stopAutoplay],
    );

    useEffect(() => {
        startAutoplay();
        return () => {
            stopAutoplay();
            if (resumeTimeoutRef.current) {
                clearTimeout(resumeTimeoutRef.current);
            }
        };
    }, [startAutoplay, stopAutoplay]);

    const next = () => onManualCarouselNav((p) => (p + 1) % total);
    const prev = () => onManualCarouselNav((p) => (p - 1 + total) % total);
    const selectSlide = (index) => onManualCarouselNav(() => index);

    const heroPassageEase = [0.22, 1, 0.36, 1];
    const heroPassageItem = {
        hidden: { opacity: 0, y: 16 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.75, ease: heroPassageEase },
        },
    };
    const heroPassageStagger = {
        hidden: {},
        show: {
            transition: { staggerChildren: 0.11, delayChildren: 0.2 },
        },
    };

    const heroNavBtnClass =
        'w-9 h-9 md:w-10 md:h-10 shrink-0 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors';

    const heroCarouselNav = (
        <motion.div
            className="pointer-events-auto z-20 flex flex-col items-center gap-2 pt-1"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: heroPassageEase, delay: 0.35 }}
        >
            <div className="text-center">
                <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] text-foreground/40 uppercase mb-1">
                    Program
                </div>
                <div className="font-display text-foreground text-2xl sm:text-3xl md:text-4xl font-bold leading-none">
                    {String(currentIndex + 1).padStart(2, '0')}
                    <span className="text-foreground/30 text-base sm:text-xl md:text-2xl">
                        /{String(total).padStart(2, '0')}
                    </span>
                </div>
            </div>
            <div className="flex gap-1.5 justify-center">
                <button
                    onClick={prev}
                    data-testid="hero-prev"
                    className={heroNavBtnClass}
                    aria-label="Previous program"
                >
                    <ChevronLeft size={16} />
                </button>
                <button
                    onClick={next}
                    data-testid="hero-next"
                    className={heroNavBtnClass}
                    aria-label="Next program"
                >
                    <ChevronRight size={16} />
                </button>
            </div>
        </motion.div>
    );

    const heroCtaButtons = (
        <>
            <a
                href="#calendly-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 px-6 py-2 items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-power text-sm sm:text-base"
                data-testid="hero-cta-book-now"
            >
                Book Now
            </a>
            <Button
                variant="ghost"
                onClick={onCTA}
                data-testid="hero-cta-walk"
                className="btn-glass text-sm sm:text-base h-11 px-6"
            >
                Browse Programs
            </Button>
        </>
    );

    return (
        <section className="scene bg-background" aria-label="Hero" data-testid="scene-hero">
            <AnimatePresence mode="sync">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                >
                    <Placeholder
                        tone={current.tone}
                        label={current.imageLabel}
                        overlay={0.65}
                        eager
                    />
                    <div className="absolute inset-0 pointer-events-none hero-bg-vignette" aria-hidden />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />


            <div className="absolute inset-x-0 top-[6.75rem] bottom-12 z-[11] flex flex-col pointer-events-none lg:contents">
            <motion.div className="order-1 z-[12] w-full flex-shrink-0 px-4 sm:px-8 pointer-events-auto lg:order-none lg:absolute lg:z-[12] lg:left-16 lg:right-auto lg:inset-x-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:px-0 lg:pb-0 lg:w-[480px] xl:w-[540px] lg:overflow-visible">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto flex w-full max-w-[min(100%,22rem)] flex-col items-center lg:max-w-none lg:block"
                >
                <div className="relative flex w-full max-w-[min(92vw,300px)] flex-col items-center max-lg:gap-0 lg:grid lg:w-full lg:max-w-none lg:min-h-[280px] [grid-template-areas:'stack']">
                <motion.div
                    className="hero-door-frame pointer-events-none w-full shrink-0 opacity-50 max-lg:relative max-lg:h-[min(42vh,320px)] max-lg:max-w-[280px] [grid-area:stack] lg:absolute lg:z-0 lg:left-[-25%] lg:bottom-[3.91rem] lg:top-auto lg:h-[clamp(290px,44vh,440px)] lg:w-[140%] lg:min-w-[360px] lg:max-w-[560px]"
                    aria-hidden
                >
                    <svg
                        viewBox="0 0 320 500"
                        className="h-full w-full"
                        fill="none"
                        preserveAspectRatio="xMidYMin meet"
                    >
                        <defs>
                            <linearGradient id="heroDoorGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="hsl(146 50% 36% / 0.18)" />
                                <stop offset="50%" stopColor="hsl(43 53% 54% / 0.42)" />
                                <stop offset="100%" stopColor="hsl(0 0% 100% / 0.55)" />
                            </linearGradient>
                            <radialGradient id="heroDoorGlow" cx="50%" cy="52%" r="50%">
                                <stop offset="0%" stopColor="hsl(43 53% 54% / 0.38)" />
                                <stop offset="100%" stopColor="hsl(43 53% 54% / 0)" />
                            </radialGradient>
                        </defs>
                        <ellipse cx="160" cy="268" rx="200" ry="230" fill="url(#heroDoorGlow)" />
                        <motion.path
                            d="M40 480 V185 a120 120 0 0 1 240 0 V480"
                            stroke="url(#heroDoorGrad)"
                            strokeWidth="4"
                            fill="hsl(43 53% 54% / 0.14)"
                            initial={{ pathLength: 0, opacity: 0.2 }}
                            whileInView={{ pathLength: 1, opacity: 0.65 }}
                            transition={{ duration: 1.6, ease: 'easeOut' }}
                        />
                        <motion.path
                            d="M70 480 V195 a90 90 0 0 1 180 0 V480"
                            stroke="hsl(0 0% 100% / 0.45)"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0, opacity: 0.15 }}
                            whileInView={{ pathLength: 1, opacity: 0.5 }}
                            transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                        />
                        <motion.path
                            d="M100 480 V205 a60 60 0 0 1 120 0 V480"
                            stroke="hsl(0 0% 100% / 0.28)"
                            strokeWidth="1.25"
                            fill="none"
                            initial={{ pathLength: 0, opacity: 0.1 }}
                            whileInView={{ pathLength: 1, opacity: 0.4 }}
                            transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                        />
                    </svg>
                </motion.div>
                <motion.div
                    className="relative z-10 flex w-full flex-col justify-end pointer-events-none max-lg:absolute max-lg:inset-x-0 max-lg:top-0 max-lg:mx-auto max-lg:h-[min(42vh,320px)] max-lg:max-w-[280px] [grid-area:stack] lg:relative lg:h-full"
                    variants={heroPassageStagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.35 }}
                >
                    <motion.div className="flex w-full flex-col justify-end items-center px-2 pb-[10%] text-center pointer-events-auto lg:h-auto lg:justify-start lg:items-stretch lg:pb-0 lg:px-0 lg:text-left">
                        <motion.p
                            variants={heroPassageItem}
                            className="font-arabic text-gold text-2xl sm:text-2xl lg:text-3xl mb-2 sm:mb-3 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]"
                        >
                            الباب مفتوح
                        </motion.p>
                        <motion.h1
                            variants={heroPassageItem}
                            className="font-display font-bold text-foreground text-balance text-[clamp(3rem,12vw,4.5rem)] sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5rem] leading-[0.9] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)]"
                        >
                            Walk
                            <span className="block text-foreground/80 font-light italic">
                                the Path.
                            </span>
                        </motion.h1>
                        <motion.p
                            variants={heroPassageItem}
                            className="text-foreground/80 mt-2 max-lg:mt-1 max-lg:mb-0 max-lg:leading-snug max-lg:text-base sm:mt-3 max-w-[min(100%,16.5rem)] text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium lg:mt-4 lg:max-w-sm"
                        >
                            The door is open. The work is yours.
                            <br className="hidden sm:inline" />
                            Step through when you’re ready.
                        </motion.p>
                        <motion.div
                            variants={heroPassageItem}
                            className="hidden"
                        >
                            {heroCtaButtons}
                        </motion.div>
                    </motion.div>
                </motion.div>
                <motion.div
                    className="hero-threshold-sill my-2.5"
                    aria-hidden
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    whileInView={{ opacity: 0.7, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: heroPassageEase, delay: 0.45 }}
                />
                <motion.div
                    className="hero-mobile-cta-row z-10 shrink-0 px-1"
                    data-testid="hero-cta-mobile-row"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: heroPassageEase, delay: 0.55 }}
                >
                    {heroCtaButtons}
                </motion.div>
                </div>
                </motion.div>
            </motion.div>

            <div className="order-2 flex flex-1 min-h-[240px] w-full flex-col items-center justify-center gap-1 pointer-events-none lg:order-none lg:absolute lg:left-[54%] lg:right-6 xl:right-10 lg:top-[65%] lg:-translate-y-1/2 lg:h-auto lg:min-h-0 lg:w-[42%] lg:max-w-[640px]">
                <div className="pointer-events-auto z-20 flex w-full flex-col items-center gap-2 lg:gap-3">
                    <div className="flex w-full items-center justify-center gap-2 lg:gap-4">
                        <button
                            type="button"
                            onClick={prev}
                            data-testid="hero-prev-lg"
                            className={`${heroNavBtnClass} hidden`}
                            aria-label="Previous program"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <div className="min-w-0 flex-1">
                            <HeroQueueCarousel
                                currentIndex={currentIndex}
                                onSelect={selectSlide}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={next}
                            data-testid="hero-next-lg"
                            className={`${heroNavBtnClass} hidden`}
                            aria-label="Next program"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                    {heroCarouselNav}
                </div>
            </div>
            </div>

            <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 items-center gap-2 font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-4 sm:h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
