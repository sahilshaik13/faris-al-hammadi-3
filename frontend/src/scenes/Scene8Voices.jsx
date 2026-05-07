import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';

/**
 * Scene 8 — The Voices
 * Auto-rotating testimonial carousel. Big quote, small avatar block, dot pager.
 */
export const Scene8Voices = () => {
    const [idx, setIdx] = useState(0);
    const total = testimonials.length;
    const t = testimonials[idx];

    useEffect(() => {
        const id = setInterval(() => setIdx((p) => (p + 1) % total), 6500);
        return () => clearInterval(id);
    }, [total]);

    const prev = () => setIdx((p) => (p - 1 + total) % total);
    const next = () => setIdx((p) => (p + 1) % total);

    const isAr = t.lang === 'ar';

    return (
        <section
            className={`scene relative ${t.bg}`}
            aria-label="The Voices"
            data-testid="scene-voices"
        >
            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />

            {/* Soft brand glow */}
            <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />

            {/* Section heading — positioned at the very top center, compact, so
                it never sits underneath the testimonial quote */}
            <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 z-20 text-center px-6">
                <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 mb-1.5">
                    08 · The Voices
                </div>
                <div className="font-arabic text-gold text-sm md:text-base mb-1">
                    أصوات الحقيقة
                </div>
                <h2 className="font-display font-bold text-foreground text-base sm:text-lg md:text-xl leading-snug">
                    The proof is in the men.
                </h2>
            </div>

            {/* Quote stage */}
            <div className="absolute inset-0 flex items-center justify-center px-5 sm:px-10 md:px-16 pt-32 sm:pt-28 md:pt-24 pb-24 sm:pb-20">
                <div className="max-w-4xl w-full text-center relative">
                    <Quote
                        size={48}
                        className="mx-auto text-primary/35 mb-4 sm:mb-5 md:mb-6"
                        strokeWidth={1.2}
                    />

                    <AnimatePresence mode="wait">
                        <motion.blockquote
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            dir={isAr ? 'rtl' : 'ltr'}
                            className={`${
                                isAr ? 'font-arabic' : 'font-display'
                            } text-foreground/95 text-lg sm:text-2xl md:text-3xl lg:text-4xl leading-snug font-light tracking-tight text-balance`}
                        >
                            “{t.quote}”
                        </motion.blockquote>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`meta-${idx}`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{
                                duration: 0.5,
                                delay: 0.15,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4"
                        >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-primary/40 to-gold/40 grid place-items-center font-display font-bold text-foreground border border-[hsl(0_0%_100%/0.12)]">
                                {t.initials}
                            </div>
                            <div className={isAr ? 'text-right font-arabic' : 'text-left font-display'}>
                                <div className="font-bold text-foreground text-sm sm:text-base md:text-lg">
                                    {t.name}
                                </div>
                                <div className="text-foreground/55 text-[0.7rem] sm:text-xs md:text-sm">
                                    {t.role} · {t.meta}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Dot pager */}
            <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIdx(i)}
                        aria-label={`Voice ${i + 1}`}
                        data-testid={`voice-dot-${i}`}
                        className={`transition-all duration-500 rounded-full ${
                            i === idx
                                ? 'w-8 h-1 bg-primary shadow-glow'
                                : 'w-1 h-1 bg-foreground/30 hover:bg-foreground/70'
                        }`}
                    />
                ))}
            </div>

            {/* Arrow controls */}
            <div className="absolute bottom-5 sm:bottom-7 left-5 md:left-12 z-20 flex items-center gap-2">
                <button
                    onClick={prev}
                    data-testid="voice-prev"
                    className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                    aria-label="Previous"
                >
                    <ChevronLeft size={16} />
                </button>
                <button
                    onClick={next}
                    data-testid="voice-next"
                    className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                    aria-label="Next"
                >
                    <ChevronRight size={16} />
                </button>
            </div>

            {/* Counter */}
            <div className="absolute bottom-6 sm:bottom-8 right-5 md:right-12 z-20 font-display text-[0.65rem] sm:text-[0.7rem] tracking-[0.3em] uppercase text-foreground/55">
                {String(idx + 1).padStart(2, '0')}
                <span className="text-foreground/30"> / {String(total).padStart(2, '0')}</span>
            </div>
        </section>
    );
};

export default Scene8Voices;
