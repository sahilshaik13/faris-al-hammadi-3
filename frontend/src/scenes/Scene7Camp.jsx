import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { Compass, Users, Heart, Star } from 'lucide-react';

const CARDS = [
  { icon: Compass, title: 'Leadership', desc: 'Navigate challenges with clarity and conviction' },
  { icon: Star, title: 'Self-Reliance', desc: 'Build unshakeable confidence from within' },
  { icon: Users, title: 'Brotherhood', desc: 'Form bonds that last a lifetime' },
  { icon: Heart, title: 'Values in Action', desc: 'Live your beliefs, not just preach them' },
];

export const Scene7Camp = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const ySky = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
    const yMid = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
    const yFg = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

    return (
        <section
            ref={ref}
            className="scene bg-gradient-camp-sky relative flex flex-col justify-between"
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

            <div className="relative z-20 flex-1 flex flex-col justify-between pt-24 pb-10 px-6 md:px-16 w-full h-full">
                
                <div className="flex justify-between items-start w-full mt-4 md:mt-10">
                    <div>
                        <div className="inline-block px-3 py-1 bg-primary/20 rounded-full font-display text-[0.55rem] sm:text-[0.65rem] tracking-[0.2em] text-sage uppercase font-medium mb-4 border border-primary/30">
                            Beyond the Screen
                        </div>
                        <h2 className="font-display font-bold text-foreground text-5xl sm:text-6xl md:text-[5.5rem] lg:text-[7.5rem] leading-[0.85] tracking-tight uppercase">
                            Retreat<br />With Faris.
                        </h2>
                    </div>
                    
                    <div className="hidden md:block text-right pt-6">
                        <div className="font-arabic text-foreground/40 text-4xl lg:text-6xl mt-2 drop-shadow-md">
                            تخييم مع فارس
                        </div>
                    </div>
                </div>

                <div className="w-full mt-auto pt-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-5xl">
                        {CARDS.map((c, i) => {
                            const Icon = c.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{
                                        duration: 0.7,
                                        delay: 0.1 + i * 0.1,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="flex flex-col p-4 md:p-5 rounded-[20px] border border-white/10"
                                    style={{
                                        background: 'rgba(10,10,10,0.70)',
                                        backdropFilter: 'blur(20px)',
                                        WebkitBackdropFilter: 'blur(20px)',
                                    }}
                                >
                                    <Icon className="text-sage mb-3 md:mb-5" size={24} />
                                    <h3 className="font-display font-bold text-foreground text-xs md:text-sm uppercase tracking-wider mb-1.5 md:mb-2">{c.title}</h3>
                                    <p className="font-display text-[0.65rem] md:text-xs text-foreground/70 leading-relaxed">{c.desc}</p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene7Camp;
