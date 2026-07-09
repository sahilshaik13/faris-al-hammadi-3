import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const DUALITY_BG = `${process.env.PUBLIC_URL || ''}/images/same-man.png`;

const LeftPanel = ({ inView }) => (
    <motion.div
        initial={{ x: '-100%' }}
        animate={inView ? { x: 0 } : { x: '-100%' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="duality-panel-blend relative overflow-hidden h-full w-full"
    >
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent pointer-events-none z-[3]" />
        <span className="hidden md:block absolute left-3 bottom-10 writing-vertical-flip font-display font-bold text-[0.7rem] tracking-[0.3em] text-foreground/30 z-[5]">
            THE ARENA
        </span>
        <div className="absolute bottom-5 sm:bottom-7 md:bottom-9 left-4 sm:left-6 md:left-10 right-3 sm:right-5 md:right-8 z-[6]">
            <div className="text-sage uppercase font-display font-medium tracking-[0.3em] text-[0.55rem] sm:text-[0.65rem] mb-1.5 sm:mb-2">
                Discipline
            </div>
            <div className="font-display font-bold text-foreground text-lg sm:text-3xl md:text-4xl lg:text-[3.25rem] leading-[0.95] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Trains the body.
                <span className="block">Builds the mind.</span>
            </div>
            <div className="text-foreground/75 mt-1 sm:mt-1.5 text-[0.65rem] sm:text-xs md:text-sm">
                Guards the soul.
            </div>
        </div>
    </motion.div>
);

const RightPanel = ({ inView }) => (
    <motion.div
        initial={{ x: '100%' }}
        animate={inView ? { x: 0 } : { x: '100%' }}
        transition={{
            duration: 0.85,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
        }}
        className="duality-panel-blend relative overflow-hidden h-full w-full"
    >
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/65 to-transparent pointer-events-none z-[3]" />
        <span className="hidden md:block absolute right-0 bottom-10 writing-vertical font-display font-bold text-[0.7rem] tracking-[0.3em] text-gold/30 z-[5] pointer-events-none">
            GUIDANCE
        </span>
        <div
            className="absolute bottom-5 sm:bottom-7 md:bottom-9 right-4 sm:right-5 md:right-6 left-3 sm:left-5 md:left-8 z-[6] text-right md:pr-5 lg:pr-6"
        >
            <div className="text-gold uppercase font-display font-bold tracking-[0.35em] text-[0.55rem] sm:text-[0.65rem] md:text-xs mb-1 sm:mb-1.5">
                Guidance
            </div>
            <div className="font-display font-bold text-foreground text-lg sm:text-3xl md:text-4xl lg:text-[3.25rem] leading-[0.95] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Islamic values
                <span className="block">made clear,</span>
            </div>
            <div className="text-gold/90 mt-1 sm:mt-1.5 text-[0.65rem] sm:text-xs md:text-sm">
                practical, and relevant
                <span className="block">for young men.</span>
            </div>
        </div>
    </motion.div>
);

export const Scene2Duality = () => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.35 });

    return (
        <section
            ref={sectionRef}
            className="scene scene-pinned scene-duality-soft scene-duality-deployed bg-background"
            aria-label="The Duality"
            data-testid="scene-duality"
        >
            <div className="absolute inset-0 z-0">
                <img
                    src={DUALITY_BG}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    aria-hidden
                />
                <div
                    className="absolute inset-0 bg-gradient-to-b from-black/22 via-[#06221d]/34 to-black/78"
                    aria-hidden
                />
            </div>
            <div className="grid grid-cols-2 h-full w-full">
                <LeftPanel inView={inView} />
                <RightPanel inView={inView} />
            </div>

            <div className="duality-soft-seam absolute top-24 bottom-0 left-1/2 -translate-x-1/2 z-[10]" />

            <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-foreground/80 animate-drift"
                style={{ boxShadow: '0 0 20px hsl(146 50% 36% / 0.7)', zIndex: 11 }}
                aria-hidden
            />

            <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[20] text-center pointer-events-none w-[92%] sm:w-auto px-4"
                style={{ textShadow: '0 0 40px hsl(0 0% 0% / 0.92)' }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="font-display font-bold text-foreground leading-[0.85] text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
                        One Man.
                        <span className="block">One Standard.</span>
                    </div>
                    <div className="font-display text-foreground/55 mt-5 sm:mt-6 text-sm sm:text-base md:text-lg leading-relaxed normal-case tracking-normal">
                        The same values in the masjid, the gym,
                        <span className="block">the home, and the world.</span>
                    </div>
                </motion.div>
            </div>

        </section>
    );
};

export default Scene2Duality;
