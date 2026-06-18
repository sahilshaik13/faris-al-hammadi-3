import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { MobileOnly, TabletOnly, DesktopOnly } from '@/components/Responsive';
import HeroLayoutMobile from '@/components/hero/HeroLayoutMobile';
import HeroLayoutTablet from '@/components/hero/HeroLayoutTablet';
import HeroLayoutDesktop from '@/components/hero/HeroLayoutDesktop';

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
        if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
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
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
        };
    }, [startAutoplay, stopAutoplay]);

    const next = () => onManualCarouselNav((p) => (p + 1) % total);
    const prev = () => onManualCarouselNav((p) => (p - 1 + total) % total);
    const selectSlide = (index) => onManualCarouselNav(() => index);

    const heroCtaCompact = (
        <>
            <a
                href="#calendly-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium btn-power"
                data-testid="hero-cta-book-now"
            >
                Book Now
            </a>
            <Button variant="ghost" onClick={onCTA} data-testid="hero-cta-walk" className="btn-glass">
                Browse Programs
            </Button>
        </>
    );

    const heroCtaDesktop = (
        <>
            <a
                href="#calendly-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 px-4 py-1.5 items-center justify-center whitespace-nowrap rounded-md font-medium btn-power text-xs sm:text-sm"
                data-testid="hero-cta-book-now"
            >
                Book Now
            </a>
            <Button variant="ghost" onClick={onCTA} data-testid="hero-cta-walk" className="btn-glass text-xs sm:text-sm h-9 px-4">
                Browse Programs
            </Button>
        </>
    );

    const baseLayoutProps = {
        currentIndex,
        onSelectSlide: selectSlide,
        onPrev: prev,
        onNext: next,
        total,
    };

    const layoutPropsCompact = { ...baseLayoutProps, ctaButtons: heroCtaCompact };
    const layoutPropsDesktop = { ...baseLayoutProps, ctaButtons: heroCtaDesktop };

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
                    <Placeholder tone={current.tone} label={current.imageLabel} overlay={0.65} eager />
                    <div className="absolute inset-0 pointer-events-none hero-bg-vignette" aria-hidden />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none hero-desktop-curve-shade" aria-hidden />

            <MobileOnly>
                <HeroLayoutMobile {...layoutPropsCompact} />
            </MobileOnly>
            <TabletOnly>
                <HeroLayoutTablet {...layoutPropsCompact} />
            </TabletOnly>
            <DesktopOnly>
                <HeroLayoutDesktop {...layoutPropsDesktop} />
            </DesktopOnly>

            <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 items-center gap-2 font-display text-[0.55rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-4 sm:h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
