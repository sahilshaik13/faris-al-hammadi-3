import React from 'react';
import { motion } from 'framer-motion';
import HeroQueueCarousel from '@/components/HeroQueueCarousel';
import HeroHeadlineDoor from '@/components/hero/HeroHeadlineDoor';
import HeroPassageCopy from '@/components/hero/HeroPassageCopy';
import HeroPassageShade from '@/components/hero/HeroPassageShade';

export default function HeroLayoutDesktop({
    currentIndex,
    onSelectSlide,
    ctaButtons,
    showCards = true,
}) {
    return (
        <>
            <div className="hero-passage-column hero-passage-column--hero-experiment pointer-events-none">
                <motion.div
                    className="pointer-events-auto w-full max-w-xl"
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="hero-passage-stack flex w-full translate-y-8 flex-col items-start">
                        <HeroPassageShade />
                        <HeroHeadlineDoor tier="desktop">
                            <HeroPassageCopy ctaButtons={ctaButtons} align="left" variant="desktop" part="headline" />
                        </HeroHeadlineDoor>
                        <motion.div
                            className="hero-cta-row hero-cta-row--start mt-6"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                        >
                            {ctaButtons}
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {showCards ? (
                <div className="absolute left-[39%] right-2 xl:right-4 top-[58%] -translate-y-1/2 w-[60%] max-w-[1120px] z-30 pointer-events-none">
                    <div className="pointer-events-auto z-20 flex w-full flex-col items-center gap-3">
                        <HeroQueueCarousel tier="desktop" currentIndex={currentIndex} onSelect={onSelectSlide} />
                    </div>
                </div>
            ) : null}
        </>
    );
}
