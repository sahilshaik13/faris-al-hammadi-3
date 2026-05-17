import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const lines = [
    { text: 'The strongest', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'version of yourself', kind: 'en', size: 'xl', color: 'text-foreground' },
    { text: 'is the one who', kind: 'en', size: 'sm', color: 'text-sage' },
    { text: 'يخشى الله', kind: 'ar', size: 'xl', color: 'text-gold' },
    { text: 'fears Allah', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'more than he fears failure.', kind: 'en', size: 'lg', color: 'text-foreground' },
];

// Re-timed to reveal lines fast (over first 55% of the scroll track),
// then hold the fully formed text on-screen for the remaining 45% of the scroll.
const LINES_END = 0.55;
const ATTR_START = 0.58;
const ATTR_END = 0.65;
const totalLines = lines.length;
const segment = LINES_END / totalLines;

// Slightly reduced sizes to ensure the entire passage fits beautifully
// on all screen sizes once fully revealed.
const sizeClass = {
    sm: 'text-sm sm:text-xl md:text-2xl lg:text-3xl',
    lg: 'text-base sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl',
    xl: 'text-xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl',
};

const Line = ({ line, index, progress }) => {
    const start = index * segment;
    const peak = start + 0.08;
    const opacity = useTransform(progress, [start, peak, 0.99], [0, 1, 1]);
    const y = useTransform(progress, [start, peak], [20, 0]);
    const fontFamily = line.kind === 'ar' ? 'font-arabic' : 'font-display';

    return (
        <motion.span
            style={{ opacity, y }}
            dir={line.kind === 'ar' ? 'rtl' : 'ltr'}
            className={`block ${fontFamily} ${sizeClass[line.size]} ${line.color} font-bold leading-[0.95] text-balance my-[2px] sm:my-1`}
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

    const glow = useTransform(scrollYProgress, [0, 0.7], [0, 0.22]);
    const attrOpacity = useTransform(scrollYProgress, [ATTR_START, ATTR_END], [0, 1]);
    const attrY = useTransform(scrollYProgress, [ATTR_START, ATTR_END], [15, 0]);
    
    // Progress bar maps to 100% of the scene's scroll to accurately indicate length
    const fillWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
    
    const startQuoteOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 0.3]);
    const endQuoteOpacity = useTransform(scrollYProgress, [LINES_END, ATTR_END], [0, 0.3]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

    return (
        <section
            ref={ref}
            className="scene-tall bg-background relative"
            // Increased height ensures a comfortable, distinct scroll transition
            // while having plenty of track to hold the text on-screen.
            style={{ height: '350vh' }}
            aria-label="The Words"
            data-testid="scene-words"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
                <div className="absolute inset-0 pattern-islamic opacity-50 pointer-events-none" />

                <motion.div
                    style={{ opacity: glow }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/45 blur-[140px]" />
                </motion.div>

                <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45 z-10">
                    04 · The Words
                </div>

                {/* Central Quote Container */}
                <div className="relative flex-1 w-full max-w-5xl mx-auto px-6 sm:px-12 flex items-center justify-center pt-8">
                    <div className="flex flex-col items-center justify-center text-center w-full relative">
                        <motion.span
                            style={{ opacity: startQuoteOpacity }}
                            className="absolute -top-10 sm:-top-16 md:-top-20 left-0 sm:left-4 font-display text-foreground/20 text-5xl sm:text-7xl md:text-8xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            “
                        </motion.span>

                        {lines.map((line, i) => (
                            <Line key={line.text} line={line} index={i} progress={scrollYProgress} />
                        ))}

                        <motion.span
                            style={{ opacity: endQuoteOpacity }}
                            className="absolute -bottom-8 sm:-bottom-12 right-0 sm:right-4 font-display text-foreground/20 text-5xl sm:text-7xl md:text-8xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            ”
                        </motion.span>

                        <motion.div
                            style={{ opacity: attrOpacity, y: attrY }}
                            className="flex items-center gap-2 sm:gap-3 mt-6 sm:mt-10 font-display text-foreground/70"
                        >
                            <span className="block w-8 sm:w-10 h-px bg-gold/60" />
                            <span className="text-[0.58rem] sm:text-sm tracking-[0.16em] sm:tracking-[0.18em] uppercase">
                                Faris Hammadi
                            </span>
                            <span className="font-arabic text-gold text-xs sm:text-base">فارس حمادي</span>
                        </motion.div>
                    </div>
                </div>

                {/* Footer Area with Progress Bar */}
                <div className="relative h-24 sm:h-32 w-full flex flex-col items-center justify-end pb-8 sm:pb-12 pointer-events-none shrink-0">
                    <motion.div
                        style={{ opacity: hintOpacity }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-2 font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift z-10"
                    >
                        <span className="block w-px h-4 sm:h-5 bg-foreground/30" />
                        Keep scrolling
                    </motion.div>

                    {/* Progress Bar Container - highly visible and properly placed */}
                    <div className="w-48 sm:w-64 h-[3px] bg-foreground/10 z-10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            style={{ width: fillWidth }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene3Words;
