import React from 'react';
import { motion } from 'framer-motion';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';
import HeroCarouselNav from '@/components/hero/HeroCarouselNav';
import HeroDoorSvg from '@/components/hero/HeroDoorSvg';
import HeroPassageCopy from '@/components/hero/HeroPassageCopy';

const ease = [0.22, 1, 0.36, 1];

const DOOR_H = 'h-[min(calc(var(--app-vh-unit,1vh)*28),220px)]';
const DOOR_MAX = 'max-w-[220px]';

export default function HeroLayoutMobile({
    currentIndex,
    onSelectSlide,
    onPrev,
    onNext,
    total,
    ctaButtons,
}) {
    return (
        <div className="absolute inset-x-0 top-[4.25rem] bottom-4 z-[11] flex flex-col pointer-events-none">
            <div className="order-1 z-[12] w-full shrink-0 px-3 pointer-events-auto">
                <div className="relative mx-auto flex w-full max-w-[min(100%,19rem)] flex-col items-center">
                    <div className={`relative flex w-full max-w-[min(88vw,220px)] flex-col items-center [grid-template-areas:'stack']`}>
                        <HeroDoorSvg
                            className={`hero-door-frame pointer-events-none w-full shrink-0 opacity-50 relative ${DOOR_H} ${DOOR_MAX} [grid-area:stack]`}
                        />
                        <div
                            className={`absolute inset-x-0 top-0 z-10 mx-auto flex ${DOOR_H} ${DOOR_MAX} w-full flex-col justify-end pointer-events-none [grid-area:stack]`}
                        >
                            <HeroPassageCopy ctaButtons={ctaButtons} align="center" variant="mobile" />
                        </div>
                        <motion.div
                            className="hero-threshold-sill hero-threshold-sill--compact my-1"
                            aria-hidden
                            initial={{ opacity: 0, scaleX: 0.6 }}
                            whileInView={{ opacity: 0.7, scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease, delay: 0.45 }}
                        />
                        <motion.div
                            className="hero-mobile-cta-row hero-mobile-cta-row--compact z-10 shrink-0 px-0.5"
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
            </div>

            <div className="order-2 flex flex-1 min-h-[168px] w-full flex-col items-center justify-center gap-0.5 pointer-events-none z-30">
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
        </div>
    );
}
