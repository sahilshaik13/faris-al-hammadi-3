import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scene 3 — The Words
 * Long pinned scene where the brand statement builds word-by-word as the user scrolls.
 * Implementation: section is 300vh tall; inner is sticky 100vh; words fade based on scroll progress.
 */
const stages = [
    { text: 'THE STRONGEST', kind: 'en-large', range: [0.0, 0.16] },
    { text: 'VERSION OF YOURSELF', kind: 'en-large', range: [0.14, 0.30] },
    { text: 'IS THE ONE WHO', kind: 'en-mid sage', range: [0.28, 0.44] },
    { text: 'يخشى الله', kind: 'ar-large gold', range: [0.42, 0.62] },
    { text: 'FEARS ALLAH', kind: 'en-large', range: [0.6, 0.74] },
    { text: 'MORE THAN HE FEARS FAILURE.', kind: 'en-large', range: [0.72, 0.92] },
];

const Word = ({ stage, progress }) => {
    const [start, end] = stage.range;
    const opacity = useTransform(progress, [start, start + 0.04, end - 0.04, end + 0.05], [0, 1, 1, 1]);
    const x = useTransform(progress, [start, start + 0.06], ['100%', '0%']);
    const cls = stage.kind.includes('sage')
        ? 'text-sage'
        : stage.kind.includes('gold')
          ? 'text-gold'
          : 'text-foreground';
    const font = stage.kind.includes('ar') ? 'font-arabic' : 'font-display';
    const size = stage.kind.includes('large')
        ? 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl'
        : 'text-4xl sm:text-5xl md:text-6xl';

    return (
        <motion.span
            style={{ opacity, x }}
            className={`block ${font} ${size} ${cls} font-bold leading-[0.95] text-balance`}
            dir={stage.kind.includes('ar') ? 'rtl' : 'ltr'}
        >
            {stage.text}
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
    const glow = useTransform(scrollYProgress, [0, 0.9], [0, 0.18]);

    return (
        <section
            ref={ref}
            className="scene-tall bg-background relative"
            style={{ height: '320vh' }}
            aria-label="The Words"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <div className="absolute inset-0 pattern-islamic opacity-60 pointer-events-none" />
                <motion.div
                    style={{ opacity: glow }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/40 blur-[120px]" />
                </motion.div>

                <div className="absolute top-24 left-1/2 -translate-x-1/2 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                    03 · The Words
                </div>

                <div className="relative h-full w-full flex flex-col items-center justify-center text-center px-6 gap-3 md:gap-4">
                    {stages.map((s, i) => (
                        <Word key={i} stage={s} progress={scrollYProgress} />
                    ))}

                    {/* Attribution — fades in late */}
                    <motion.div
                        style={{
                            opacity: useTransform(
                                scrollYProgress,
                                [0.92, 1.0],
                                [0, 1],
                            ),
                        }}
                        className="flex items-center gap-3 mt-10 font-display text-foreground/65"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 2l2.39 6.96H22l-6.18 4.49L18.21 22 12 17.27 5.79 22l2.39-8.55L2 9h7.61z"
                                stroke="hsl(var(--gold))"
                                strokeWidth="1.2"
                            />
                        </svg>
                        <span className="text-sm">— Faris Hammadi</span>
                        <span className="font-arabic text-gold text-base">فارس حمادي</span>
                    </motion.div>
                </div>

                {/* Scroll progress bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-40 h-px bg-foreground/10">
                    <motion.div
                        className="h-full bg-primary"
                        style={{ width: useTransform(scrollYProgress, [0, 1], ['0%', '100%']) }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Scene3Words;
