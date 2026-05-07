import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { methodSteps } from '@/lib/data';

/**
 * Scene 6 — The Method
 * 4-step animated vertical timeline. Left: portrait. Right: timeline + steps.
 */
export const Scene6Method = () => {
    return (
        <section className="scene bg-background grid grid-cols-1 md:grid-cols-[35%_65%]" aria-label="The Method">
            {/* Left — portrait */}
            <div className="relative h-[35vh] md:h-full">
                <Placeholder
                    tone="tone-scholar"
                    label="Image 16 — Faris speaking at mic"
                    overlay={0.45}
                />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
                <div className="absolute bottom-6 left-6 md:left-10">
                    <div className="font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 mb-2">
                        06 · The Method
                    </div>
                    <div className="font-arabic text-gold text-base md:text-xl">
                        المنهج
                    </div>
                </div>
            </div>

            {/* Right — timeline */}
            <div className="relative h-full p-6 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="mb-10 md:mb-14">
                    <div className="font-display text-[0.65rem] tracking-[0.4em] uppercase text-sage mb-3">
                        How we work
                    </div>
                    <h2 className="font-display font-bold text-foreground text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
                        Four steps to
                        <span className="block text-foreground/65 font-light">
                            walk the path.
                        </span>
                    </h2>
                </div>

                <div className="relative pl-8 md:pl-12">
                    {/* Static timeline track */}
                    <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-foreground/10" />
                    {/* Active grow line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-3 md:left-5 top-2 w-px bg-gradient-to-b from-primary via-primary/70 to-primary/15"
                    />

                    <ul className="space-y-7 md:space-y-9">
                        {methodSteps.map((s, i) => (
                            <motion.li
                                key={s.n}
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.2 + i * 0.18,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative"
                            >
                                {/* Node */}
                                <span className="absolute -left-[26px] md:-left-[34px] top-2 w-3 h-3 rounded-full bg-primary shadow-glow" />
                                <div className="font-display text-[0.6rem] tracking-[0.35em] uppercase text-primary/85 mb-1">
                                    Step {s.n}
                                </div>
                                <div className="font-arabic text-gold text-sm md:text-base mb-1">
                                    {s.ar}
                                </div>
                                <div className="font-display font-bold text-foreground text-xl md:text-2xl mb-2">
                                    {s.title}
                                </div>
                                <p className="text-foreground/60 text-sm md:text-base leading-relaxed max-w-[520px]">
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
