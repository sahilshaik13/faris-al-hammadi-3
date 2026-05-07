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
 *
 * Layout rules:
 *   • Each panel's caption block is constrained to its OWN half — it never
 *     bleeds across the centre seam, so the "SAME MAN." headline always
 *     sits over a clean negative-space band.
 *   • On small viewports the centre headline is pulled up so the seam
 *     shimmer + bottom captions retain breathing room.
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
                    {/* Caption — pinned to the left half only (right edge stops
                        well before the seam so it cannot overlap centre text) */}
                    <div className="absolute bottom-5 sm:bottom-7 md:bottom-9 left-4 sm:left-6 md:left-10 right-3 sm:right-5 md:right-8 z-[6]">
                        <div className="text-sage uppercase font-display font-medium tracking-[0.3em] text-[0.55rem] sm:text-[0.65rem] mb-1.5 sm:mb-2">
                            Discipline
                        </div>
                        <div className="font-display font-bold text-foreground text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.95] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                            5 DAYS / WEEK
                        </div>
                        <div className="text-foreground/75 mt-1 sm:mt-1.5 text-[0.65rem] sm:text-xs md:text-sm">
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
                    {/* Caption — pinned to the right half only */}
                    <div
                        className="absolute bottom-5 sm:bottom-7 md:bottom-9 right-4 sm:right-6 md:right-10 left-3 sm:left-5 md:left-8 z-[6] text-right"
                        dir="rtl"
                    >
                        <div className="text-gold uppercase font-arabic font-bold tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm mb-1 sm:mb-1.5">
                            القيم
                        </div>
                        <div className="font-arabic font-bold text-foreground text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.95] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                            ١٠+ سنوات
                        </div>
                        <div className="font-arabic text-gold/90 mt-1 sm:mt-1.5 text-[0.65rem] sm:text-xs md:text-sm">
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

            {/* Center overlap text — pulled up slightly on small screens so the
                bottom captions never reach into the headline column.
                NOTE: We center via a non-animated wrapper so framer-motion's
                inline `transform` (used for `y`) cannot cancel the
                `translate(-50%,-50%)` centering. */}
            <div
                className="absolute left-1/2 top-[42%] sm:top-1/2 z-[20] -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none w-[92%] sm:w-auto px-4"
                style={{ textShadow: '0 0 40px hsl(0 0% 0% / 0.92)' }}
            >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="font-display font-bold text-foreground leading-[0.85] text-[3rem] sm:text-7xl md:text-8xl lg:text-[8rem]">
                    SAME
                    <span className="block">MAN.</span>
                </div>
                <div className="font-display text-foreground/55 mt-3 sm:mt-4 text-[0.6rem] sm:text-xs tracking-[0.4em] uppercase">
                    Athlete · Mentor · Believer
                </div>
            </motion.div>
            </div>

            {/* Scene tag */}
            <div className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                02 · The Duality
            </div>
        </section>
    );
};

export default Scene2Duality;
