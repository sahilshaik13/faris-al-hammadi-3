import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { campCards } from '@/lib/data';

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

    return (
        <section
            ref={ref}
            className="scene bg-gradient-camp-sky relative"
            aria-label="The Retreat"
            data-testid="scene-retreat"
        >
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

            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                03 · The Retreat
            </div>

            <motion.div
                style={{ y: titleY }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
                <div className="font-arabic text-gold text-base md:text-xl mb-2 md:mb-3">
                    المخيم مع فارس
                </div>
                {/* User image text says BEYOND THE SCREEN CAMPING WITH FARIS 
                    but PR R-01 says Rename 'Camping' to 'Retreat' */}
                <div className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.35em] text-sage uppercase font-medium mb-4">
                    Beyond the Screen
                </div>
                <h2 className="font-display font-bold text-foreground text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] leading-[0.9] tracking-tight max-w-[18ch]">
                    Retreat with Faris.
                </h2>
                <div className="font-arabic text-gold text-base sm:text-lg lg:text-2xl mt-4">
                    تخييم مع فارس
                </div>
            </motion.div>

            {/* R-02: Replace info/text cards with full images */}
            <div className="absolute inset-0 z-[15] pointer-events-none">
                {campCards.map((c, i) => {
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
                            className={`absolute ${positions[i]} w-[120px] h-[160px] sm:w-[160px] sm:h-[210px] md:w-[200px] md:h-[260px] rounded-xl overflow-hidden glass-strong pointer-events-auto`}
                            data-testid={`camp-image-card-${c.icon}`}
                        >
                            <Placeholder tone="tone-outdoor" label={c.title} overlay={0.4} />
                            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="font-display font-bold text-foreground text-[0.7rem] md:text-xs">
                                    {c.title}
                                </div>
                                <div className="font-display text-[0.5rem] md:text-[0.6rem] text-foreground/70 mt-1 leading-tight line-clamp-2">
                                    {c.subtitle}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 font-display text-[0.65rem] tracking-[0.4em] uppercase text-foreground/55">
                <span>Cohort of 12</span>
                <span className="block w-8 h-px bg-foreground/30" />
                <span>Quarterly</span>
            </div>
        </section>
    );
};

export default Scene7Camp;
