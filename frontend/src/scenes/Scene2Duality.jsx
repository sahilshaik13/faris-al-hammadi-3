import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Placeholder from '@/components/Placeholder';

const LeftPanel = ({ inView }) => (
    <motion.div
        initial={{ x: '-100%' }}
        animate={inView ? { x: 0 } : { x: '-100%' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full min-h-full w-full overflow-hidden"
    >
        <Placeholder
            tone="tone-athlete"
            label="Image 9 — Deadlift starting position"
            overlay={0.4}
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent pointer-events-none z-[3]" />
        <span className="hidden md:block absolute left-3 bottom-10 writing-vertical-flip font-display font-bold text-[0.7rem] tracking-[0.3em] text-foreground/30 z-[5]">
            THE ARENA
        </span>
        <div className="absolute bottom-5 sm:bottom-7 md:bottom-9 left-4 sm:left-6 md:left-10 right-3 sm:right-5 md:right-8 z-[6]">
            <div className="text-sage uppercase font-display font-medium tracking-[0.3em] text-[0.55rem] sm:text-[0.65rem] mb-1.5 sm:mb-2">
                Discipline
            </div>
            <div className="font-display font-bold text-foreground text-lg sm:text-3xl md:text-4xl lg:text-5xl leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Trains the body.
                <br />
                Builds the mind.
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
        className="relative h-full min-h-full w-full overflow-hidden"
    >
        <Placeholder
            tone="tone-scholar"
            label="Image 14 — Thobe portrait"
            overlay={0.3}
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/65 to-transparent pointer-events-none z-[3]" />
        <span className="hidden md:block absolute right-1 bottom-10 writing-vertical font-display font-bold text-[0.7rem] tracking-[0.3em] text-gold/30 z-[5] pointer-events-none">
            GUIDANCE
        </span>
        <div className="absolute bottom-5 sm:bottom-7 md:bottom-9 right-5 sm:right-6 md:right-7 left-3 sm:left-5 md:left-8 z-[6] text-right">
            <div className="text-gold uppercase font-display font-bold tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm mb-1 sm:mb-1.5">
                Guidance
            </div>
            <div className="font-display font-bold text-foreground text-lg sm:text-3xl md:text-4xl lg:text-5xl leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Islamic values
                <br />
                made clear,
            </div>
            <div className="text-gold/90 mt-1 sm:mt-1.5 text-[0.65rem] sm:text-xs md:text-sm leading-snug">
                practical, and relevant
                <br />
                for young men.
            </div>
        </div>
    </motion.div>
);

export const Scene2Duality = () => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.35, once: true });

    return (
        <section
            ref={sectionRef}
            className="scene scene-pinned relative overflow-hidden bg-background"
            aria-label="The Duality"
            data-testid="scene-duality"
        >
            <div className="absolute inset-0 grid grid-cols-2">
                <LeftPanel inView={inView} />
                <RightPanel inView={inView} />
            </div>

            <div className="absolute top-24 bottom-0 left-1/2 -translate-x-1/2 w-px z-[10] bg-gradient-seam" />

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
                    <div className="font-display font-bold text-foreground leading-none text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
                        One Man.
                        <br />
                        One Standard.
                    </div>
                    <div className="font-display text-foreground/55 mt-3 sm:mt-4 text-xs sm:text-sm md:text-base leading-snug max-w-[min(100%,22rem)] sm:max-w-md mx-auto">
                        The same values in the masjid, the gym,
                        <br />
                        the home, and the world.
                    </div>
                </motion.div>
            </div>

        </section>
    );
};

export default Scene2Duality;
