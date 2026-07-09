import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';

const quoteVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
};

const metaVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
};

const QuoteDisplay = ({ t, idx, isAr }) => (
    <div className="max-w-3xl w-full text-center relative px-2">
        <Quote size={36} className="mx-auto text-primary/35 mb-1.5 sm:mb-2" strokeWidth={1.2} />

        <AnimatePresence mode="wait">
            <motion.div
                key={`quote-${idx}`}
                role="blockquote"
                variants={quoteVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                dir={isAr ? 'rtl' : 'ltr'}
                className={`${
                    isAr ? 'font-arabic' : 'font-display'
                } text-foreground/95 text-base sm:text-xl md:text-2xl lg:text-3xl leading-snug font-light tracking-tight text-balance`}
            >
                “{t.quote}”
            </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
            <motion.div
                key={`meta-${idx}`}
                variants={metaVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2.5 sm:mt-3 mb-3.5 sm:mb-4 flex items-center justify-center gap-3"
            >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary/40 to-gold/40 grid place-items-center font-display font-bold text-foreground text-sm border border-[hsl(0_0%_100%/0.12)]">
                    {t.initials}
                </div>
                <div className={isAr ? 'text-right font-arabic' : 'text-left font-display'}>
                    <div className="font-bold text-foreground text-sm sm:text-base">
                        {t.name}
                    </div>
                    <div className="text-foreground/55 text-[0.65rem] sm:text-xs">
                        {t.role} · {t.meta}
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    </div>
);

export const Scene8Voices = () => {
    const [idx, setIdx] = useState(0);
    const total = testimonials.length;
    const t = testimonials[idx];

    useEffect(() => {
        const id = setInterval(() => setIdx((p) => (p + 1) % total), 6500);
        return () => clearInterval(id);
    }, [total]);

    const prev = useCallback(() => setIdx((p) => (p - 1 + total) % total), [total]);
    const next = useCallback(() => setIdx((p) => (p + 1) % total), [total]);

    const isAr = t.lang === 'ar';

    return (
        <section
            className="scene scene-fit scene-fit-all scene-voices-soft relative flex flex-col overflow-hidden bg-background"
            aria-label="The Voices"
            data-testid="scene-voices"
        >
            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />
            <div
                className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/10 blur-[140px] max-lg:perf-soft-blur pointer-events-none"
                aria-hidden
            />

            <div className="relative z-10 flex flex-col shrink-0 pt-[2.6rem] sm:pt-12 md:pt-[3.3rem]">
                <header className="shrink-0 text-center px-4 pb-0 sm:pb-1 max-md:pb-0">
                    <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 mb-1">
                        07 · The Voices
                    </div>
                    <div className="font-arabic text-gold text-sm md:text-base">أصوات الحقيقة</div>
                    <h2 className="font-display font-bold text-foreground text-sm sm:text-base md:text-lg leading-snug mt-0.5">
                        The proof is in the men.
                    </h2>
                </header>

                <div className="flex flex-col items-center justify-center px-4 py-2 pb-10 sm:px-8 sm:py-2.5 sm:pb-12 md:px-10 md:py-2 md:pb-10 lg:pb-12">
                    <QuoteDisplay t={t} idx={idx} isAr={isAr} />

                    {/* Controls row: [prev] [dots] [next] centered, counter on right */}
                    <div className="mt-5 sm:mt-6 w-full flex items-center justify-center relative">
                        {/* Prev / Next + dots — all inline and centered */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={prev}
                                data-testid="voice-prev"
                                className="w-8 h-8 sm:w-9 sm:h-9 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                                aria-label="Previous"
                            >
                                <ChevronLeft size={15} />
                            </button>

                            <div className="flex items-center gap-2.5">
                                {Array.from({ length: total }).map((_, i) => (
                                    <button
                                        key={`dot-${i}`}
                                        onClick={() => setIdx(i)}
                                        aria-label={`Voice ${i + 1}`}
                                        data-testid={`voice-dot-${i}`}
                                        className={`transition-all duration-500 rounded-full ${
                                            i === idx
                                                ? 'w-7 h-1 bg-primary shadow-glow'
                                                : 'w-1 h-1 bg-foreground/30 hover:bg-foreground/70'
                                        }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={next}
                                data-testid="voice-next"
                                className="w-8 h-8 sm:w-9 sm:h-9 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                                aria-label="Next"
                            >
                                <ChevronRight size={15} />
                            </button>
                        </div>

                        {/* Counter — absolute right so it doesn't disturb centering */}
                        <div className="absolute right-0 font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] uppercase text-foreground/50">
                            {String(idx + 1).padStart(2, '0')}
                            <span className="text-foreground/30"> / {String(total).padStart(2, '0')}</span>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Scene8Voices;
