import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { ArrowRight } from 'lucide-react';
import { programs } from '@/lib/data';

/**
 * Scene 4 — The Programs (Horizontal film strip via vertical scroll)
 * Section is 5x viewport tall; inner film strip is sticky and translates horizontally.
 */
export const Scene4Programs = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end end'],
    });

    // 5 frames — strip width is 500vw → translate -400vw at progress 1
    const x = useTransform(scrollYProgress, [0, 1], ['0vw', '-400vw']);
    const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section
            ref={ref}
            className="scene-tall bg-background relative"
            style={{ height: '500vh' }}
            aria-label="The Programs"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Scene tag */}
                <div className="absolute top-24 left-6 md:left-12 z-30 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                    04 · The Programs
                </div>
                <div className="absolute top-24 right-6 md:right-12 z-30 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                    Scroll → Horizontal
                </div>

                <motion.div
                    style={{ x }}
                    className="flex h-full will-change-transform"
                >
                    {programs.map((p, i) => (
                        <ProgramFrame key={p.id} p={p} index={i} total={programs.length} />
                    ))}
                </motion.div>

                {/* Frame counter */}
                <FrameCounter progress={scrollYProgress} total={programs.length} />

                {/* Bottom progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground/8 z-30">
                    <motion.div
                        className="h-full bg-primary shadow-glow"
                        style={{ width: progressWidth }}
                    />
                </div>
            </div>
        </section>
    );
};

const FrameCounter = ({ progress, total }) => {
    const [val, setVal] = React.useState(1);
    React.useEffect(() => {
        return progress.on('change', (v) => {
            const idx = Math.min(total, Math.max(1, Math.ceil(v * total) || 1));
            setVal(idx);
        });
    }, [progress, total]);
    return (
        <div className="absolute bottom-6 right-6 md:right-12 z-30 font-display text-[0.78rem] tracking-[0.2em] uppercase text-foreground/55">
            Program {String(val).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
    );
};

const ProgramFrame = ({ p, index, total }) => {
    return (
        <div className="relative w-screen h-screen shrink-0">
            <Placeholder tone={p.tone} label={p.imageLabel} overlay={0.55} />

            {/* Frame number background typography */}
            <div
                className="absolute right-2 -bottom-6 md:right-8 md:-bottom-10 font-display font-bold text-foreground/[0.045] leading-[0.85] pointer-events-none select-none"
                style={{ fontSize: '25vw' }}
            >
                {String(index + 1).padStart(2, '0')}
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-[5] flex items-end p-6 md:p-12 lg:p-20">
                <div className="max-w-[620px] w-full">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="font-display text-[0.65rem] tracking-[0.3em] uppercase text-foreground/55">
                            {p.number}
                        </span>
                        <span className="h-px w-12 bg-foreground/30" />
                    </div>
                    <div className="font-arabic font-bold text-gold text-xl md:text-2xl mb-3">
                        {p.arabic}
                    </div>
                    <h2 className="font-display font-bold text-foreground leading-[0.92] text-5xl sm:text-6xl md:text-7xl lg:text-[8rem]">
                        {p.title}
                        <span className="block text-foreground/85">{p.subtitle}</span>
                    </h2>
                    <div className="w-16 h-px bg-primary mt-6" />
                    <p className="text-foreground/65 mt-5 max-w-[440px] leading-relaxed text-sm md:text-base">
                        {p.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-7">
                        {p.tags.map((t) => (
                            <span
                                key={t}
                                className="glass-card px-4 py-1.5 rounded-full text-xs font-display text-foreground/75"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                    <button className="mt-7 inline-flex items-center gap-2 font-display font-semibold text-sage text-sm tracking-wide hover:text-foreground transition-colors group">
                        Explore Program
                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </button>
                </div>
            </div>

            {/* Right-side decorative SVG icon */}
            <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-[260px] h-[260px] opacity-[0.13] pointer-events-none">
                <DecorIcon idx={index} />
            </div>
        </div>
    );
};

const DecorIcon = ({ idx }) => {
    const icons = [
        // Crescent + book
        <svg key="a" viewBox="0 0 200 200" fill="none">
            <path
                d="M150 100a50 50 0 11-78-41 60 60 0 1078 41z"
                stroke="hsl(var(--gold))"
                strokeWidth="1.5"
            />
            <rect x="50" y="60" width="80" height="80" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        </svg>,
        // Kettlebell
        <svg key="b" viewBox="0 0 200 200" fill="none">
            <path
                d="M85 50h30v15a45 45 0 11-30 0V50z"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
            />
            <circle cx="100" cy="120" r="45" stroke="hsl(var(--gold))" strokeWidth="1.5" />
        </svg>,
        // Mountain
        <svg key="c" viewBox="0 0 200 200" fill="none">
            <path d="M20 160l50-90 30 50 30-30 50 70z" stroke="hsl(var(--sage))" strokeWidth="1.5" />
            <circle cx="150" cy="50" r="15" stroke="hsl(var(--gold))" strokeWidth="1.5" />
        </svg>,
        // Microphone
        <svg key="d" viewBox="0 0 200 200" fill="none">
            <rect x="85" y="40" width="30" height="80" rx="15" stroke="hsl(var(--gold))" strokeWidth="1.5" />
            <path d="M60 100a40 40 0 0080 0M100 140v25" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        </svg>,
        // Stack of cards
        <svg key="e" viewBox="0 0 200 200" fill="none">
            <rect x="40" y="40" width="100" height="60" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            <rect x="60" y="70" width="100" height="60" stroke="hsl(var(--gold))" strokeWidth="1.5" />
            <rect x="80" y="100" width="100" height="60" stroke="hsl(var(--sage))" strokeWidth="1.5" />
        </svg>,
    ];
    return icons[idx % icons.length];
};

export default Scene4Programs;
