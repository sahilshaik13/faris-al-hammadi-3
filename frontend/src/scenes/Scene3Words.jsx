import React, { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PINNED_SECTION_SCRUB } from '@/lib/scrollConfig';
import { getViewportHeight } from '@/lib/stableViewport';
import useBreakpoint from '@/hooks/useBreakpoint';

gsap.registerPlugin(ScrollTrigger);

const lines = [
    { text: 'The strongest', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'version of yourself', kind: 'en', size: 'xl', color: 'text-foreground' },
    { text: 'is the one who', kind: 'en', size: 'sm', color: 'text-sage' },
    { text: 'يخشى الله', kind: 'ar', size: 'xl', color: 'text-gold' },
    { text: 'fears Allah', kind: 'en', size: 'lg', color: 'text-foreground/90' },
    { text: 'more than he fears failure.', kind: 'en', size: 'lg', color: 'text-foreground' },
];

const LINES_COMPLETE_AT = 0.88;
const BUFFER_START = 0.88;
const ATTR_START = 0.76;
const ATTR_END = 0.84;
const LINE_REVEAL_BLEND = 0.32;
const PIN_SCROLL_VH = { mobile: 140, tablet: 150, desktop: 150 };
const totalLines = lines.length;
const lineSegment = 1 / totalLines;

/* Typography isolated per tier — no shared responsive soup */
const sizeClass = {
    sm: 'text-base mobile:text-base tablet:text-lg desktop:text-xl',
    lg: 'text-xl mobile:text-xl tablet:text-2xl desktop:text-3xl',
    xl: 'text-[clamp(1.65rem,7.5vw,2.25rem)] mobile:text-[clamp(1.65rem,7.5vw,2.25rem)] tablet:text-3xl desktop:text-[3.25rem]',
};

const Line = ({ line, index, progress }) => {
    const start = index * lineSegment;
    const peak = start + lineSegment * LINE_REVEAL_BLEND;
    const opacity = useTransform(progress, [start, peak, peak + 0.02], [0, 1, 1]);
    const y = useTransform(progress, [start, peak], [16, 0]);
    const fontFamily = line.kind === 'ar' ? 'font-arabic' : 'font-display';

    return (
        <motion.span
            style={{ opacity, y }}
            dir={line.kind === 'ar' ? 'rtl' : 'ltr'}
            className={`block ${fontFamily} ${sizeClass[line.size]} ${line.color} font-bold leading-[0.95] lg:leading-[0.92] text-balance my-[2px] sm:my-1 lg:my-0.5`}
            data-testid={`words-line-${index}`}
        >
            {line.text}
        </motion.span>
    );
};

export const Scene3Words = () => {
    const ref = useRef(null);
    const scrollTriggerRef = useRef(null);
    const scrollYProgress = useMotionValue(0);
    const bp = useBreakpoint();
    const bpRef = useRef(bp);
    bpRef.current = bp;

    useLayoutEffect(() => {
        const section = ref.current;
        if (!section) return;

        const getPinScrollDistance = () => {
            const vh = getViewportHeight();
            const tier = bpRef.current;
            return Math.round(vh * (PIN_SCROLL_VH[tier] / 100));
        };

        const ctx = gsap.context(() => {
            scrollTriggerRef.current = ScrollTrigger.create({
                trigger: section,
                start: 'top top',
                end: () => `+=${getPinScrollDistance()}`,
                pin: true,
                pinSpacing: true,
                pinType: 'fixed',
                scrub: PINNED_SECTION_SCRUB,
                anticipatePin: 0,
                invalidateOnRefresh: true,
                onUpdate: (self) => scrollYProgress.set(self.progress),
            });
        }, section);

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('resize', refresh);
        window.addEventListener('app-vh-change', refresh);
        const refreshId = setTimeout(refresh, 450);
        const refreshLate = setTimeout(refresh, 1200);

        return () => {
            clearTimeout(refreshId);
            clearTimeout(refreshLate);
            window.removeEventListener('resize', refresh);
            window.removeEventListener('app-vh-change', refresh);
            scrollTriggerRef.current?.kill(true);
            scrollTriggerRef.current = null;
            ctx.revert();
        };
    }, [scrollYProgress]);

    const linesProgress = useTransform(
        scrollYProgress,
        [0, LINES_COMPLETE_AT],
        [0, 1],
        { clamp: true },
    );

    const glow = useTransform(scrollYProgress, [0, LINES_COMPLETE_AT], [0, 0.22]);
    const attrOpacity = useTransform(scrollYProgress, [ATTR_START, ATTR_END], [0, 1]);
    const attrY = useTransform(scrollYProgress, [ATTR_START, ATTR_END], [12, 0]);
    const fillWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
    const startQuoteOpacity = useTransform(scrollYProgress, [0, 0.04], [0, 0.3]);
    const endQuoteOpacity = useTransform(scrollYProgress, [0.68, BUFFER_START], [0, 0.3]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

    return (
        <section
            ref={ref}
            className="scene scene-pinned bg-background relative z-[1]"
            aria-label="The Words"
            data-testid="scene-words"
        >
            <div className="h-full w-full min-h-0 overflow-hidden flex flex-col">
                <div className="absolute inset-0 pattern-islamic opacity-50 pointer-events-none" />

                <motion.div style={{ opacity: glow }} className="absolute inset-0 pointer-events-none">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] rounded-full bg-primary/45 blur-[140px] max-lg:perf-soft-blur" />
                </motion.div>

                <div className="relative flex-1 min-h-0 w-full max-w-5xl mx-auto px-6 flex items-center justify-center pt-16 mobile:pt-16 tablet:pt-20 tablet:px-10 desktop:pt-[5.5rem] desktop:px-12 desktop:pb-2">
                    <div className="flex flex-col items-center justify-center text-center w-full max-h-full relative">
                        <motion.span
                            style={{ opacity: startQuoteOpacity }}
                            className="absolute -top-8 sm:-top-12 lg:-top-14 left-0 sm:left-4 font-display text-foreground/20 text-5xl sm:text-6xl lg:text-7xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            “
                        </motion.span>

                        {lines.map((line, i) => (
                            <Line key={line.text} line={line} index={i} progress={linesProgress} />
                        ))}

                        <motion.span
                            style={{ opacity: endQuoteOpacity }}
                            className="absolute -bottom-6 sm:-bottom-8 lg:-bottom-10 right-0 sm:right-4 font-display text-foreground/20 text-5xl sm:text-6xl lg:text-7xl leading-none select-none pointer-events-none"
                            aria-hidden
                        >
                            ”
                        </motion.span>

                        <motion.div
                            style={{ opacity: attrOpacity, y: attrY }}
                            className="flex items-center gap-2 sm:gap-3 mt-5 sm:mt-8 lg:mt-6 font-display text-foreground/70"
                        >
                            <span className="block w-8 sm:w-10 h-px bg-gold/60" />
                            <span className="text-[0.58rem] sm:text-sm tracking-[0.16em] sm:tracking-[0.18em] uppercase">
                                Faris Al Hammadi
                            </span>
                            <span className="font-arabic text-gold text-xs sm:text-base">فارس حمادي</span>
                        </motion.div>
                    </div>
                </div>

                <div className="relative h-20 sm:h-24 lg:h-20 w-full flex flex-col items-center justify-end pb-6 sm:pb-8 lg:pb-6 pointer-events-none shrink-0">
                    <motion.div
                        style={{ opacity: hintOpacity }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-2 font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift z-10"
                    >
                        <span className="block w-px h-4 sm:h-5 bg-foreground/30" />
                        Keep scrolling
                    </motion.div>

                    <div className="w-48 sm:w-64 h-[3px] bg-foreground/10 z-10 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-primary" style={{ width: fillWidth }} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene3Words;
