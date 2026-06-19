import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { classes, heroBackgroundOrder, CALENDLY_URL } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { MobileOnly, TabletOnly, DesktopOnly } from '@/components/Responsive';
import HeroLayoutMobile from '@/components/hero/HeroLayoutMobile';
import HeroLayoutTablet from '@/components/hero/HeroLayoutTablet';
import HeroLayoutDesktop from '@/components/hero/HeroLayoutDesktop';

const HERO_AUTOPLAY_MS = 5500;
const HERO_NAV_INACTIVITY_MS = 3000;

export const Scene1Hero = ({ onCTA }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const total = classes.length;
    const current = classes[currentIndex];
    const currentBackground = classes[heroBackgroundOrder[currentIndex] ?? currentIndex];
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

    const heroCtas = (
        <>
            <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-btn btn-power inline-flex"
                data-testid="hero-cta-book-now"
            >
                Book Now
            </a>
            <Button
                variant="ghost"
                onClick={onCTA}
                data-testid="hero-cta-walk"
                className="hero-cta-btn btn-glass !h-auto"
            >
                Browse Classes
            </Button>
        </>
    );

    const baseLayoutProps = {
        currentIndex,
        onSelectSlide: selectSlide,
        onPrev: prev,
        onNext: next,
        total,
        ctaButtons: heroCtas,
    };

    const layoutProps = { ...baseLayoutProps };

    return (
        <section className="scene bg-background" aria-label="Hero" data-testid="scene-hero">
            <AnimatePresence mode="sync">
                <motion.div
                    key={currentBackground.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                >
                    <Placeholder
                        tone={currentBackground.tone}
                        label={currentBackground.imageLabel}
                        overlay={0.65}
                        eager
                    />
                    <div className="absolute inset-0 pointer-events-none hero-bg-vignette" aria-hidden />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none hero-desktop-curve-shade" aria-hidden />

            <MobileOnly>
                <HeroLayoutMobile {...layoutProps} />
            </MobileOnly>
            <TabletOnly>
                <HeroLayoutTablet {...layoutProps} />
            </TabletOnly>
            <DesktopOnly>
                <HeroLayoutDesktop {...layoutProps} />
            </DesktopOnly>

            <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 items-center gap-2 font-display text-[0.55rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-4 sm:h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
