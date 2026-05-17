import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { methodSteps } from '@/lib/data';

export const Scene6Method = () => {
    return (
        <section
            className="scene bg-background grid grid-cols-[38%_62%] md:grid-cols-[36%_64%]"
            aria-label="The Method"
            data-testid="scene-method"
        >
            <div className="relative overflow-hidden h-full border-r border-white/5">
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
                    {/* Line is at left-2.5 (10px) / left-4 (16px) */}
                    <div className="absolute left-2.5 md:left-4 top-1 bottom-1 w-px bg-foreground/10" />
                    
                    {/* T-01: Slow down the animation speed of the lines (duration: 2.5s) */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-2.5 md:left-4 top-1 w-px bg-gradient-to-b from-primary via-primary/70 to-primary/15"
                    />

                    {/* T-02: Fill available space (justify-between h-full) and centre dots perfectly */}
                    <ul className="flex flex-col justify-between h-full py-4">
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
                                {/* 
                                    T-02: Centre dots along the line perfectly.
                                    Container pl-5(20px), line left-2.5(10px). Dot center needs to be at 10px.
                                    Dot w-2(8px). So left position is 10px - 20px - 4px = -14px.
                                    sm: pl-7(28px), line left-2.5(10px). Dot w-2.5(10px).
                                    Dot center at 10.5px. 10.5px - 28px - 5px = -22.5px. -> -left-[22.5px]
                                    md: pl-10(40px), line left-4(16px). Dot w-2.5(10px).
                                    Dot center at 16.5px. 16.5px - 40px - 5px = -28.5px. -> -left-[28.5px]
                                */}
                                <span className="absolute -left-[14px] sm:-left-[22.5px] md:-left-[28.5px] top-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-primary shadow-glow" />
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
