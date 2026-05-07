import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { Mountain, Compass, Flame, Star } from 'lucide-react';
import { campCards } from '@/lib/data';

/**
 * Scene 7 — The Camp
 * Multi-layer parallax: sky / mountains / foreground move at different speeds.
 * Floating value cards drift with offset.
 */
export const Scene7Camp = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const ySky = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
    const yMid = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
    const yFg = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
    const titleY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

    const icons = { mountain: Mountain, compass: Compass, flame: Flame, star: Star };

    return (
        <section
            ref={ref}
            className="scene bg-gradient-camp-sky relative"
            aria-label="The Camp"
            data-testid="scene-camp"
        >
            {/* Sky / atmosphere */}
            <motion.div
                style={{ y: ySky }}
                className="absolute inset-0 will-change-transform"
            >
                <Placeholder
                    tone="tone-outdoor"
                    label="Image 13 — Camp at dusk (sky)"
                    overlay={0.35}
                    showGrain={false}
                />
            </motion.div>

            {/* Mid layer — soft mountain silhouette */}
            <motion.div
                style={{ y: yMid }}
                className="absolute inset-x-0 bottom-0 h-2/3 will-change-transform pointer-events-none"
                aria-hidden
            >
                <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="w-full h-full">
                    <path
                        d="M0 480 L160 360 L300 420 L460 280 L620 380 L820 240 L1000 360 L1180 300 L1320 380 L1440 320 L1440 600 L0 600 Z"
                        fill="hsl(150 35% 7%)"
                        fillOpacity="0.85"
                    />
                </svg>
            </motion.div>

            {/* Foreground — closer ridge */}
            <motion.div
                style={{ y: yFg }}
                className="absolute inset-x-0 bottom-0 h-1/2 will-change-transform pointer-events-none"
                aria-hidden
            >
                <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="w-full h-full">
                    <path
                        d="M0 320 L180 220 L380 280 L600 180 L820 250 L1080 200 L1280 270 L1440 220 L1440 400 L0 400 Z"
                        fill="hsl(0 0% 3%)"
                    />
                </svg>
            </motion.div>

            {/* Star/spark dust */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(40)].map((_, i) => (
                    <motion.span
                        key={i}
                        className="absolute w-[2px] h-[2px] rounded-full bg-gold/70"
                        style={{
                            left: `${(i * 53) % 100}%`,
                            top: `${(i * 37) % 60}%`,
                        }}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{
                            duration: 3 + (i % 5),
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: (i * 0.13) % 4,
                        }}
                    />
                ))}
            </div>

            {/* Scene tag */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                07 · The Camp
            </div>

            {/* Center title — sized so it never bleeds into corner cards */}
            <motion.div
                style={{ y: titleY }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
                <div className="font-arabic text-gold text-base md:text-xl mb-2 md:mb-3">
                    المخيم مع فارس
                </div>
                <h2 className="font-display font-bold text-foreground text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] leading-[0.9] tracking-tight max-w-[18ch]">
                    Three days.
                    <span className="block text-foreground/55 font-light">
                        No phones.
                    </span>
                </h2>
                <p className="text-foreground/65 mt-4 md:mt-5 max-w-md text-xs sm:text-sm md:text-base px-4">
                    Mountain air. Hard challenges. Real conversations.
                    <br className="hidden sm:inline" />
                    The trip that rewires priorities.
                </p>
            </motion.div>

            {/* Floating value cards — pushed further into the corners so they
                never sit underneath the headline */}
            <div className="absolute inset-0 z-[15] pointer-events-none">
                {campCards.map((c, i) => {
                    const Icon = icons[c.icon] || Star;
                    const positions = [
                        'top-[14%] left-[3%] sm:top-[16%] sm:left-[4%]',
                        'top-[14%] right-[3%] sm:top-[16%] sm:right-[4%]',
                        'bottom-[16%] left-[3%] sm:bottom-[18%] sm:left-[4%]',
                        'bottom-[16%] right-[3%] sm:bottom-[18%] sm:right-[4%]',
                    ];
                    return (
                        <motion.div
                            key={c.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.3 + i * 0.12,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`absolute ${positions[i]} glass-strong rounded-xl md:rounded-2xl px-2.5 py-2 md:px-4 md:py-3 min-w-[120px] max-w-[160px] sm:min-w-[160px] sm:max-w-[210px] md:max-w-[230px] pointer-events-auto`}
                            data-testid={`camp-card-${c.icon}`}
                        >
                            <div className="flex items-center gap-2 md:gap-3">
                                <span className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-primary/15 border border-primary/30 grid place-items-center text-sage shrink-0">
                                    <Icon size={14} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="font-display font-bold text-foreground text-[0.72rem] md:text-sm leading-tight">
                                        {c.title}
                                    </div>
                                    <div className="font-display text-[0.5rem] md:text-[0.6rem] tracking-normal md:tracking-[0.18em] md:uppercase text-foreground/60 leading-tight mt-0.5">
                                        {c.subtitle}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 font-display text-[0.65rem] tracking-[0.4em] uppercase text-foreground/55">
                <span>Cohort of 12</span>
                <span className="block w-8 h-px bg-foreground/30" />
                <span>Quarterly</span>
            </div>
        </section>
    );
};

export default Scene7Camp;
