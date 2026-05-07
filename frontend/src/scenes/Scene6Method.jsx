import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { methodSteps } from '@/lib/data';

/**
 * Scene 6 — The Method
 * 4-step animated vertical timeline. Left: portrait. Right: timeline + steps.
 * Layout fixed so ALL 4 steps fit in the viewport at every breakpoint.
 */
export const Scene6Method = () => {
    return (
        <section
            className="scene bg-background grid grid-cols-[38%_62%] md:grid-cols-[36%_64%]"
            aria-label="The Method"
            data-testid="scene-method"
        >
            {/* Left — portrait */}
            <div className="relative h-full">
                <Placeholder
                    tone="tone-scholar"
                    label="Image 16 — Faris speaking at mic"
                    overlay={0.45}
                />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
                <div className="absolute bottom-3 md:bottom-6 left-3 md:left-10">
                    <div className="font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 mb-2">
                        06 · The Method
                    </div>
                    <div className="font-arabic text-sm md:text-xl text-gold">
                        المنهج
                    </div>
                </div>
            </div>

            {/* Right — timeline (compressed so 4 steps always fit) */}
            <div className="relative h-full px-3 sm:px-4 md:px-10 lg:px-12 pt-6 md:pt-24 pb-5 md:pb-8 flex flex-col">
                <div className="mb-3 md:mb-5">
                    <div className="font-display text-[0.6rem] md:text-[0.65rem] tracking-[0.4em] uppercase text-sage mb-2">
                        How we work
                    </div>
                    <h2 className="font-display font-bold text-foreground text-[1.8rem] sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl leading-[0.95]">
                        Four steps to
                        <span className="block text-foreground/65 font-light">
                            walk the path.
                        </span>
                    </h2>
                </div>

                <div className="relative pl-5 sm:pl-7 md:pl-10 flex-1 min-h-0 flex flex-col justify-center">
                    {/* Static timeline track */}
                    <div className="absolute left-2.5 md:left-4 top-1 bottom-1 w-px bg-foreground/10" />
                    {/* Active grow line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-2.5 md:left-4 top-1 w-px bg-gradient-to-b from-primary via-primary/70 to-primary/15"
                    />

                    <ul className="flex flex-col gap-2 sm:gap-3 md:gap-4 lg:gap-5">
                        {methodSteps.map((s, i) => (
                            <motion.li
                                key={s.n}
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.15 + i * 0.13,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative"
                                data-testid={`method-step-${s.n}`}
                            >
                                {/* Node dot */}
                                <span className="absolute -left-[18px] sm:-left-[22px] md:-left-[30px] top-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-primary shadow-glow" />
                                <div className="flex items-baseline gap-1 sm:gap-2 mb-0.5">
                                    <span className="font-display text-[0.45rem] sm:text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] uppercase text-primary/85">
                                        Step {s.n}
                                    </span>
                                    <span className="font-arabic text-gold text-[0.6rem] sm:text-xs md:text-sm">
                                        {s.ar}
                                    </span>
                                </div>
                                <div className="font-display font-bold text-foreground text-[0.95rem] sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-tight">
                                    {s.title}
                                </div>
                                <p className="text-foreground/60 text-[0.6rem] sm:text-xs md:text-sm lg:text-[0.95rem] leading-relaxed max-w-[560px] mt-0.5 line-clamp-2 md:line-clamp-none">
                                    {s.body}
                                </p>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Scene6Method;
