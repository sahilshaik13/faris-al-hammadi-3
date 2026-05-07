import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Placeholder from '@/components/Placeholder';

/**
 * Scene 9 — The Door
 * Full-bleed final CTA. Glowing doorway visual + "Walk the Path".
 */
export const Scene9Door = ({ onCTA }) => {
    return (
        <section
            className="scene relative bg-background overflow-hidden"
            aria-label="The Door"
            data-testid="scene-door"
        >
            {/* Background imagery */}
            <Placeholder
                tone="tone-scholar"
                label="Image 17 — Open doorway / horizon"
                overlay={0.65}
                className="!absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />

            {/* Glowing arched door SVG */}
            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none"
            >
                <svg
                    width="320"
                    height="520"
                    viewBox="0 0 320 520"
                    className="max-w-[60vmin] max-h-[78vh]"
                >
                    <defs>
                        <linearGradient id="doorGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="hsl(146 50% 36% / 0.05)" />
                            <stop offset="50%" stopColor="hsl(43 53% 54% / 0.30)" />
                            <stop offset="100%" stopColor="hsl(0 0% 100% / 0.55)" />
                        </linearGradient>
                        <radialGradient id="doorGlow" cx="50%" cy="60%" r="50%">
                            <stop offset="0%" stopColor="hsl(43 53% 54% / 0.55)" />
                            <stop offset="100%" stopColor="hsl(43 53% 54% / 0)" />
                        </radialGradient>
                    </defs>

                    <ellipse cx="160" cy="320" rx="200" ry="240" fill="url(#doorGlow)" />
                    {/* Arched door */}
                    <motion.path
                        d="M40 510 V200 a120 120 0 0 1 240 0 V510"
                        stroke="url(#doorGrad)"
                        strokeWidth="2"
                        fill="hsl(43 53% 54% / 0.06)"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1.6, ease: 'easeOut' }}
                    />
                    {/* Inner thresholds */}
                    <motion.path
                        d="M70 510 V210 a90 90 0 0 1 180 0 V510"
                        stroke="hsl(0 0% 100% / 0.18)"
                        strokeWidth="1"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                    />
                    <motion.path
                        d="M100 510 V220 a60 60 0 0 1 120 0 V510"
                        stroke="hsl(0 0% 100% / 0.10)"
                        strokeWidth="1"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                    />
                </svg>
            </motion.div>

            {/* Pulsing glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vmin] h-[60vmin] rounded-full bg-gold/8 blur-[120px] animate-pulse-glow" />

            {/* Scene tag */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                09 · The Door
            </div>

            {/* Centered text & CTA */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-14 sm:pb-20 md:pb-24 text-center px-5">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="font-arabic text-gold text-base sm:text-lg md:text-2xl mb-2 sm:mb-3">
                        الباب مفتوح
                    </div>
                    <h2 className="font-display font-bold text-foreground text-4xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tight">
                        Walk
                        <span className="block text-foreground/65 font-light italic">
                            the Path.
                        </span>
                    </h2>
                    <p className="text-foreground/65 mt-4 sm:mt-5 max-w-md mx-auto text-xs sm:text-sm md:text-base leading-relaxed">
                        The door is open. The work is yours.
                        <br />
                        Step through when you’re ready.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 mt-5 sm:mt-7">
                        <Button
                            onClick={onCTA}
                            variant="ghost"
                            data-testid="door-cta-primary"
                            className="btn-power inline-flex items-center gap-2 text-sm"
                        >
                            Book Consultation
                            <ArrowRight size={16} />
                        </Button>
                        <Button
                            variant="ghost"
                            data-testid="door-cta-secondary"
                            className="btn-glass text-sm"
                        >
                            Browse Programs
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Scene9Door;
