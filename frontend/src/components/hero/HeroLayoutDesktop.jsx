import React from 'react';
import { motion } from 'framer-motion';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';
import HeroCarouselNav from '@/components/hero/HeroCarouselNav';
import HeroDoorSvg from '@/components/hero/HeroDoorSvg';
import HeroPassageCopy from '@/components/hero/HeroPassageCopy';

export default function HeroLayoutDesktop({
    currentIndex,
    onSelectSlide,
    onPrev,
    onNext,
    total,
    ctaButtons,
}) {
    return (
        <>
            <motion.div
                className="absolute z-[12] left-16 top-1/2 -translate-y-1/2 w-[480px] xl:w-[540px] pointer-events-auto"
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="relative grid w-full min-h-[280px] [grid-template-areas:'stack']">
                    <HeroDoorSvg className="hero-door-frame pointer-events-none absolute z-0 left-[-25%] bottom-[3.91rem] h-[clamp(290px,44vh,440px)] w-[140%] min-w-[360px] max-w-[560px] [grid-area:stack]" />
                    <div className="relative z-10 h-full [grid-area:stack]">
                        <HeroPassageCopy ctaButtons={ctaButtons} align="left" />
                    </div>
                </div>
            </motion.div>

            <div className="absolute left-[54%] right-6 xl:right-10 top-[65%] -translate-y-1/2 w-[42%] max-w-[640px] z-30 pointer-events-none">
                <div className="pointer-events-auto z-20 flex w-full flex-col items-center gap-3">
                    <HeroQueueCarousel tier="desktop" currentIndex={currentIndex} onSelect={onSelectSlide} />
                    <HeroCarouselNav
                        className="flex"
                        currentIndex={currentIndex}
                        total={total}
                        onPrev={onPrev}
                        onNext={onNext}
                    />
                </div>
            </div>
        </>
    );
}
