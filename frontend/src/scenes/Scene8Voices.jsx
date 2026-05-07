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

            {/* Scene tag */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                08 · The Voices
            </div>

            {/* Section heading */}
            <div className="absolute top-32 md:top-36 left-6 md:left-12 z-20">
                <div className="font-arabic text-gold text-base md:text-lg mb-1">
                    أصوات الحقيقة
                </div>
                <h2 className="font-display font-bold text-foreground text-2xl md:text-4xl lg:text-5xl leading-tight">
                    The proof
                    <span className="block text-foreground/55 font-light">
                        is in the men.
                    </span>
                </h2>
            </div>

            {/* Quote stage */}
            <div className="absolute inset-0 flex items-center justify-center px-6 md:px-16">
                <div className="max-w-4xl w-full text-center relative">
                    <Quote
                        size={64}
                        className="mx-auto text-primary/35 mb-6"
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
                            } text-foreground/95 text-2xl md:text-3xl lg:text-4xl leading-snug font-light tracking-tight text-balance`}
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
                            className="mt-10 flex items-center justify-center gap-4"
                        >
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/40 to-gold/40 grid place-items-center font-display font-bold text-foreground border border-[hsl(0_0%_100%/0.12)]">
                                {t.initials}
                            </div>
                            <div className={isAr ? 'text-right font-arabic' : 'text-left font-display'}>
                                <div className="font-bold text-foreground text-base md:text-lg">
                                    {t.name}
                                </div>
                                <div className="text-foreground/55 text-xs md:text-sm">
                                    {t.role} · {t.meta}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Dot pager */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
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
            <div className="absolute bottom-8 left-6 md:left-12 z-20 flex items-center gap-2">
                <button
                    onClick={prev}
                    data-testid="voice-prev"
                    className="w-11 h-11 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                    aria-label="Previous"
                >
                    <ChevronLeft size={18} />
                </button>
                <button
                    onClick={next}
                    data-testid="voice-next"
                    className="w-11 h-11 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                    aria-label="Next"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Counter */}
            <div className="absolute bottom-10 right-6 md:right-12 z-20 font-display text-[0.7rem] tracking-[0.3em] uppercase text-foreground/55">
                {String(idx + 1).padStart(2, '0')}
                <span className="text-foreground/30"> / {String(total).padStart(2, '0')}</span>
            </div>
        </section>
    );
};

export default Scene8Voices;
