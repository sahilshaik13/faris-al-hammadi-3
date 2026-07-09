import React from 'react';
import { motion } from 'framer-motion';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';
import HeroCarouselNav from '@/components/hero/HeroCarouselNav';
import HeroHeadlineDoor from '@/components/hero/HeroHeadlineDoor';
import HeroPassageCopy from '@/components/hero/HeroPassageCopy';
import HeroPassageShade from '@/components/hero/HeroPassageShade';

const ease = [0.22, 1, 0.36, 1];

export default function HeroLayoutMobile({
    currentIndex,
    onSelectSlide,
    onPrev,
    onNext,
    total,
    ctaButtons,
    showCards = true,
}) {
    return (
        <div className="absolute inset-0 z-[11] pointer-events-none">
            <div className="hero-passage-column hero-passage-column--compact pointer-events-auto">
                <div className="hero-passage-stack flex w-full max-w-[min(100%,21rem)] flex-col items-center">
                    <HeroPassageShade />
                    <HeroHeadlineDoor tier="mobile">
                        <HeroPassageCopy ctaButtons={ctaButtons} align="center" variant="mobile" part="headline" />
                    </HeroHeadlineDoor>
                    <HeroPassageCopy ctaButtons={ctaButtons} align="center" variant="mobile" part="body" />
                    <motion.div
                        className="hero-threshold-sill hero-threshold-sill--compact my-2.5"
                        aria-hidden
                        initial={{ opacity: 0, scaleX: 0.6 }}
                        whileInView={{ opacity: 0.7, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease, delay: 0.45 }}
                    />
                    <motion.div
                        className="hero-cta-row hero-cta-row--mobile z-10 shrink-0 w-full"
                        data-testid="hero-cta-mobile-row"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, ease, delay: 0.55 }}
                    >
                        {ctaButtons}
                    </motion.div>
                </div>
            </div>

            {showCards ? (
                <div className="absolute inset-x-0 bottom-4 z-30 flex flex-col items-center justify-end gap-0.5 pointer-events-none">
                <div className="pointer-events-auto z-20 flex w-full flex-col items-center gap-1">
                    <HeroQueueCarousel tier="mobile" currentIndex={currentIndex} onSelect={onSelectSlide} />
                    <HeroCarouselNav
                        className="flex"
                        compact
                        currentIndex={currentIndex}
                        total={total}
                        onPrev={onPrev}
                        onNext={onNext}
                    />
                </div>
                </div>
            ) : null}
        </div>
    );
}
