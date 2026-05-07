import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Placeholder from '@/components/Placeholder';

/**
 * Scene 2 — The Duality
 * Two panels slide in from edges; center seam line; "SAME MAN." overlap.
 *
 * NOTE: We use useInView on a NON-TRANSFORMED parent ref. If we relied on
 * `whileInView` directly on each panel, the initial `x: -100%` / `x: 100%`
 * transform would push them off-screen — and IntersectionObserver would
 * report intersectionRatio = 0, so the animation would never fire.
 */
export const Scene2Duality = () => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.35, once: false });

    return (
        <section
            ref={sectionRef}
            className="scene bg-background"
            aria-label="The Duality"
            data-testid="scene-duality"
        >
            <div className="grid grid-cols-2 h-full w-full">
                {/* Left panel — Athlete */}
                <motion.div
                    initial={{ x: '-100%' }}
                    animate={inView ? { x: 0 } : { x: '-100%' }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden"
                >
                    <Placeholder
                        tone="tone-athlete"
                        label="Image 9 — Deadlift starting position"
                        overlay={0.4}
                    />
                    {/* Strong gradient at the bottom so the white headline never
                        clashes with the underlying photograph */}
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent pointer-events-none z-[3]" />
                    <span className="hidden md:block absolute left-3 bottom-10 writing-vertical-flip font-display font-bold text-[0.7rem] tracking-[0.3em] text-foreground/30 z-[5]">
                        THE ARENA
                    </span>
                    <div className="absolute bottom-6 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-8 md:right-1/3 z-[6]">
                        <div className="text-sage uppercase font-display font-medium tracking-[0.3em] text-[0.6rem] sm:text-[0.65rem] mb-2 sm:mb-3">
                            Discipline
                        </div>
                        <div className="font-display font-bold text-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                            5 DAYS / WEEK
                        </div>
                        <div className="text-foreground/75 mt-1.5 sm:mt-2 text-xs sm:text-sm md:text-base">
                            No shortcuts. No excuses.
                        </div>
                    </div>
                </motion.div>

                {/* Right panel — Scholar */}
                <motion.div
                    initial={{ x: '100%' }}
                    animate={inView ? { x: 0 } : { x: '100%' }}
                    transition={{
                        duration: 0.85,
                        delay: 0.08,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative overflow-hidden"
                >
                    <Placeholder
                        tone="tone-scholar"
                        label="Image 14 — Thobe portrait"
                        overlay={0.3}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/65 to-transparent pointer-events-none z-[3]" />
                    <span className="hidden md:block absolute right-3 bottom-10 writing-vertical font-arabic font-bold text-3xl text-gold/30 z-[5]">
                        القدوة
                    </span>
                    <div
                        className="absolute bottom-6 sm:bottom-8 right-5 sm:right-8 left-5 sm:left-8 md:left-1/3 z-[6] text-right"
                        dir="rtl"
                    >
                        <div className="text-gold uppercase font-arabic font-bold tracking-[0.2em] text-xs sm:text-sm mb-1.5 sm:mb-2">
                            القيم
                        </div>
                        <div className="font-arabic font-bold text-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                            ١٠+ سنوات
                        </div>
                        <div className="font-arabic text-gold/90 mt-1.5 sm:mt-2 text-xs sm:text-sm md:text-base">
                            القدوة في العمل لا في الكلام
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Center seam */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px z-[10] bg-gradient-seam" />

            {/* Seam shimmer dot */}
            <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-foreground/80"
                animate={{ y: [-20, 20, -20], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 0 20px hsl(146 50% 36% / 0.7)', zIndex: 11 }}
            />

            {/* Center overlap text */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[20] text-center pointer-events-none"
                style={{ textShadow: '0 0 40px hsl(0 0% 0% / 0.85)' }}
            >
                <div className="font-display font-bold text-foreground leading-[0.85] text-5xl sm:text-7xl md:text-8xl lg:text-[8rem]">
                    SAME
                    <span className="block">MAN.</span>
                </div>
                <div className="font-display text-foreground/50 mt-4 text-xs tracking-[0.4em] uppercase">
                    Athlete · Mentor · Believer
                </div>
            </motion.div>

            {/* Scene tag */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                02 · The Duality
            </div>
        </section>
    );
};

export default Scene2Duality;
