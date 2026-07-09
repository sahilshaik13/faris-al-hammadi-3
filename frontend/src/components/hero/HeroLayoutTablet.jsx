import React from 'react';
import { motion } from 'framer-motion';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';
import HeroCarouselNav from '@/components/hero/HeroCarouselNav';
import HeroHeadlineDoor from '@/components/hero/HeroHeadlineDoor';
import HeroPassageCopy from '@/components/hero/HeroPassageCopy';
import HeroPassageShade from '@/components/hero/HeroPassageShade';

const ease = [0.22, 1, 0.36, 1];

export default function HeroLayoutTablet({
    currentIndex,
    onSelectSlide,
    onPrev,
    onNext,
    total,
    ctaButtons,
    showCards = true,
}) {
    return (
        <div className="absolute inset-x-0 top-[5.25rem] bottom-6 z-[11] flex flex-col pointer-events-none">
            <div className="hero-passage-column hero-passage-column--tablet pointer-events-auto">
                <div className="hero-passage-stack flex w-full max-w-[18rem] flex-col items-start">
                    <HeroPassageShade />
                    <HeroHeadlineDoor tier="tablet">
                        <HeroPassageCopy ctaButtons={ctaButtons} align="left" variant="tablet" part="headline" />
                    </HeroHeadlineDoor>
                    <HeroPassageCopy ctaButtons={ctaButtons} align="left" variant="tablet" part="body" />
                    <motion.div
                        className="hero-threshold-sill hero-threshold-sill--compact my-2"
                        aria-hidden
                        initial={{ opacity: 0, scaleX: 0.6 }}
                        whileInView={{ opacity: 0.7, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease, delay: 0.45 }}
                    />
                    <motion.div
                        className="hero-cta-row hero-cta-row--start z-10 shrink-0 w-full max-w-[26rem]"
                        data-testid="hero-cta-tablet-row"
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
                <div className="flex flex-1 min-h-[220px] w-full flex-col items-center justify-center gap-1 pointer-events-none z-30">
                    <div className="pointer-events-auto z-20 flex w-full max-w-2xl flex-col items-center gap-1.5">
                        <HeroQueueCarousel tier="tablet" currentIndex={currentIndex} onSelect={onSelectSlide} />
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
