import React, { useCallback, useEffect, useRef, useState } from 'react';
import { heroClasses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { MobileOnly, TabletOnly, DesktopOnly } from '@/components/Responsive';
import HeroLayoutMobile from '@/components/hero/HeroLayoutMobile';
import HeroLayoutTablet from '@/components/hero/HeroLayoutTablet';
import HeroLayoutDesktop from '@/components/hero/HeroLayoutDesktop';
import { useBooking } from '@/components/booking/BookingProvider';

const HERO_VIDEO = `${process.env.PUBLIC_URL || ''}/images/swaying-leaves-and-plants.mp4`;

const HERO_AUTOPLAY_MS = 5500;
const HERO_NAV_INACTIVITY_MS = 3000;

const HERO_GOLD_PARTICLES = Array.from({ length: 26 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 101}%`,
    duration: `${9 + (index % 8) * 1.15}s`,
    delay: `${-(index % 13) * 1.1}s`,
    drift: `${((index * 29) % 81) - 40}px`,
    scale: 0.55 + (index % 6) * 0.18,
}));

export const Scene1Hero = ({ onCTA }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { openBooking } = useBooking();
    const total = heroClasses.length;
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
            <button
                type="button"
                onClick={openBooking}
                className="hero-cta-btn btn-power inline-flex"
                data-testid="hero-cta-book-now"
            >
                Book private consultation
            </button>
            <Button
                variant="ghost"
                onClick={onCTA}
                data-testid="hero-cta-walk"
                className="hero-cta-btn btn-glass !h-auto"
            >
                Explore Classes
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

    const layoutProps = { ...baseLayoutProps, showCards: false };

    return (
        <section className="scene bg-background" aria-label="Hero" data-testid="scene-hero">
            <div className="absolute inset-0">
                <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={HERO_VIDEO}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden
                />
                <div
                    className="absolute inset-0 z-[2] pointer-events-none"
                    style={{ background: 'hsl(0 0% 0% / 0.16)' }}
                    aria-hidden
                />
                <div className="absolute inset-0 pointer-events-none hero-bg-vignette" aria-hidden />
            </div>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none hero-desktop-curve-shade" aria-hidden />
            <div className="hero-motion-ribbon pointer-events-none" aria-hidden>
                <span />
            </div>
            <div className="hero-gold-particles pointer-events-none" aria-hidden>
                {HERO_GOLD_PARTICLES.map((particle) => (
                    <i
                        key={particle.id}
                        style={{
                            '--particle-left': particle.left,
                            '--particle-duration': particle.duration,
                            '--particle-delay': particle.delay,
                            '--particle-drift': particle.drift,
                            '--particle-scale': particle.scale,
                        }}
                    />
                ))}
            </div>

            <MobileOnly>
                <HeroLayoutMobile {...layoutProps} />
            </MobileOnly>
            <TabletOnly>
                <HeroLayoutTablet {...layoutProps} />
            </TabletOnly>
            <DesktopOnly>
                <HeroLayoutDesktop {...layoutProps} />
            </DesktopOnly>
        </section>
    );
};

export default Scene1Hero;
