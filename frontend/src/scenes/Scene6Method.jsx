import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { methodSteps } from '@/lib/data';

export const Scene6Method = () => {
    return (
        <section
            className="scene scene-fit relative bg-background grid grid-cols-[60%_40%] gap-3"
            aria-label="The Method"
            data-testid="scene-method"
        >
            <div className="relative h-full overflow-hidden border-r border-[hsl(0_0%_100%/0.08)]">
                <Placeholder
                    tone="tone-athlete"
                    label="Image 8 — Mid-rep focus"
                    overlay={0.4}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none z-10" />

                <div className="absolute bottom-3 md:bottom-6 left-3 md:left-10 z-20">
                    <div className="font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 mb-2">
                        06 · The Method
                    </div>
                    <div className="font-arabic text-sm md:text-xl text-gold">
                        المنهج
                    </div>
                </div>
            </div>

            <div
                className="absolute left-[60%] top-0 bottom-0 w-px z-20 bg-gradient-seam pointer-events-none"
                aria-hidden
            />

            <div className="relative h-full min-w-0 px-3 sm:px-4 md:px-6 lg:px-10 flex flex-col pt-20 pb-3 sm:pt-20 sm:pb-4 md:py-6 lg:py-10 lg:pt-20 lg:pb-10">
                <div className="shrink-0 mb-2 sm:mb-3">
                    <div className="font-display text-[0.6rem] md:text-[0.65rem] tracking-[0.4em] uppercase text-sage mb-1.5 md:mb-2">
                        How we work
                    </div>
                    <h2 className="font-display font-bold text-foreground text-[clamp(1.1rem,3.2vw,1.75rem)] sm:text-xl md:text-xl lg:text-2xl leading-[0.95]">
                        Four steps to
                        <span className="text-foreground/65 font-light"> walk the path.</span>
                    </h2>
                </div>

                <div className="relative flex-1 min-h-0 flex flex-col">
                    <div className="relative w-full h-full flex flex-col pl-5 sm:pl-7 md:pl-10">
                        <div className="absolute left-2.5 md:left-4 top-0 bottom-0 w-px bg-foreground/10" />
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: '100%' }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute left-2.5 md:left-4 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-primary via-primary/70 to-primary/15"
                        />

                        <ul className="flex flex-col justify-start space-y-[20px] lg:flex-1 lg:justify-evenly">
                            {methodSteps.map((s, i) => (
                                <motion.li
                                    key={s.n}
                                    initial={{ opacity: 0, x: 24 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.15 + i * 0.13,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="relative"
                                    data-testid={`method-step-${s.n}`}
                                >
                                    <span className="absolute -left-[14px] sm:-left-[22.5px] md:-left-[28.5px] top-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-primary shadow-glow" />
                                    <div className="flex items-baseline gap-1 sm:gap-2 mb-0.5">
                                        <span className="font-display text-[0.45rem] sm:text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] uppercase text-primary/85">
                                            Step {s.n}
                                        </span>
                                        <span className="font-arabic text-gold text-[0.6rem] sm:text-xs md:text-sm">
                                            {s.ar}
                                        </span>
                                    </div>
                                    <div className="font-display font-bold text-foreground text-sm sm:text-base md:text-lg lg:text-xl leading-tight">
                                        {s.title}
                                    </div>
                                    <p className="text-foreground/60 text-[0.6rem] sm:text-xs md:text-sm lg:text-[0.95rem] leading-relaxed max-w-[560px] mt-0.5">
                                        {s.body}
                                    </p>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene6Method;
