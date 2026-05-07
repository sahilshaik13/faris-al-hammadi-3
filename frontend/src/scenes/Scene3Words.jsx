import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scene 3 — The Words
 *
 * A pinned, scroll-driven manifesto build. The section is 320vh tall;
 * a sticky inner viewport stays in place while the user scrolls, and the
 * quote builds line-by-line. Every line uses opacity (with a tiny y-lift)
 * — NO horizontal translation — so nothing ever sits off-screen.
 *
 * The 6 lines stack vertically and stay visible once they appear, so the
 * full quote is assembled at the end together with the author attribution.
 */

const lines = [
    { text: 'The strongest', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'version of yourself', kind: 'en', size: 'xl', color: 'text-foreground' },
    { text: 'is the one who', kind: 'en', size: 'sm', color: 'text-sage' },
    { text: 'يخشى الله', kind: 'ar', size: 'xl', color: 'text-gold' },
    { text: 'fears Allah', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'more than he fears failure.', kind: 'en', size: 'lg', color: 'text-foreground' },
];

// Even spread across [0..0.85]; final attribution lives in [0.88..0.97]
const totalLines = lines.length;
const segment = 0.85 / totalLines; // ≈ 0.142

const sizeClass = {
    sm: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
    lg: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl',
    xl: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl',
};

const Line = ({ line, index, progress }) => {
    const start = index * segment;
    const peak = start + 0.04;
    const opacity = useTransform(
        progress,
        [start, peak, 0.96],
        [0, 1, 1],
    );
    const y = useTransform(progress, [start, peak], [16, 0]);
    const fontFamily = line.kind === 'ar' ? 'font-arabic' : 'font-display';

    return (
        <motion.span
            style={{ opacity, y }}
            dir={line.kind === 'ar' ? 'rtl' : 'ltr'}
            className={`block ${fontFamily} ${sizeClass[line.size]} ${line.color} font-bold leading-[0.95] text-balance`}
            data-testid={`words-line-${index}`}
        >
            {line.text}
        </motion.span>
    );
};

export const Scene3Words = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end end'],
    });

    // Background glow grows with progress
    const glow = useTransform(scrollYProgress, [0, 0.9], [0, 0.22]);
    // Attribution fades in at the end
    const attrOpacity = useTransform(scrollYProgress, [0.88, 0.97], [0, 1]);
    const attrY = useTransform(scrollYProgress, [0.88, 0.97], [12, 0]);
    // Progress bar fill
    const fillWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section
            ref={ref}
            className="scene-tall bg-background relative"
            style={{ height: '320vh' }}
            aria-label="The Words"
            data-testid="scene-words"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex">
                {/* Geometric pattern */}
                <div className="absolute inset-0 pattern-islamic opacity-50 pointer-events-none" />

                {/* Soft brand glow that grows as you scroll */}
                <motion.div
                    style={{ opacity: glow }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/45 blur-[140px]" />
                </motion.div>

                {/* Scene tag */}
                <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45 z-10">
                    03 · The Words
                </div>

                {/* Quote stage — fixed-height centered area so the building
                    block of lines stays anchored on the horizontal midline */}
                <div className="relative h-full w-full max-w-5xl mx-auto px-6 sm:px-10 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center text-center gap-2 sm:gap-3 md:gap-4 w-full">
                        {/* Open quote mark */}
                        <motion.span
                            style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [0, 0.4]) }}
                            className="absolute top-[10%] left-2 sm:left-6 md:left-10 font-display text-foreground/35 text-6xl md:text-8xl lg:text-9xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            “
                        </motion.span>

                        {lines.map((line, i) => (
                            <Line key={i} line={line} index={i} progress={scrollYProgress} />
                        ))}

                        {/* Close quote mark */}
                        <motion.span
                            style={{ opacity: useTransform(scrollYProgress, [0.85, 0.95], [0, 0.4]) }}
                            className="absolute bottom-[14%] right-2 sm:right-6 md:right-10 font-display text-foreground/35 text-6xl md:text-8xl lg:text-9xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            ”
                        </motion.span>

                        {/* Attribution */}
                        <motion.div
                            style={{ opacity: attrOpacity, y: attrY }}
                            className="flex items-center gap-3 mt-6 md:mt-8 font-display text-foreground/70"
                        >
                            <span className="block w-10 h-px bg-gold/60" />
                            <span className="text-xs sm:text-sm tracking-[0.18em] uppercase">
                                Faris Hammadi
                            </span>
                            <span className="font-arabic text-gold text-base">فارس حمادي</span>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll progress bar — bottom */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-40 h-px bg-foreground/10 z-10">
                    <motion.div
                        className="h-full bg-primary"
                        style={{ width: fillWidth }}
                    />
                </div>

                {/* Scroll hint at start */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.06], [1, 0]) }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift z-10"
                >
                    <span className="block w-px h-5 bg-foreground/30" />
                    Keep scrolling
                </motion.div>
            </div>
        </section>
    );
};

export default Scene3Words;
