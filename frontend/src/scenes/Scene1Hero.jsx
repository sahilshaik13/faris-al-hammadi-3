import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';

/**
 * Scene 1 — The Arena (Hero)
 * Voyage-style 3D coverflow with morphing background.
 * Layout is split into a left text column and a right carousel column on
 * lg+ viewports, and stacks vertically on mobile/tablet so nothing gets
 * clipped on a 1366×768 laptop.
 */
export const Scene1Hero = ({ onCTA }) => {
    const [active, setActive] = useState(2);
    const total = programs.length;
    const current = programs[active];

    useEffect(() => {
        const id = setInterval(() => setActive((p) => (p + 1) % total), 5500);
        return () => clearInterval(id);
    }, [total]);

    const next = () => setActive((p) => (p + 1) % total);
    const prev = () => setActive((p) => (p - 1 + total) % total);

    return (
        <section className="scene bg-background" aria-label="Hero" data-testid="scene-hero">
            {/* Morphing background */}
            <AnimatePresence mode="sync">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                >
                    <Placeholder
                        tone={current.tone}
                        label={current.imageLabel}
                        overlay={0.65}
                        eager
                    />
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backdropFilter: 'blur(28px)',
                            WebkitBackdropFilter: 'blur(28px)',
                            background:
                                'linear-gradient(180deg, hsl(0 0% 0% / 0.45), hsl(0 0% 0% / 0.78))',
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />

            {/* Layout grid: text left, carousel right (lg+); stacks on smaller */}
            <div className="relative z-10 h-full w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-2 lg:gap-8 px-5 sm:px-8 lg:pl-16 lg:pr-20 pt-24 pb-20 lg:pt-28 lg:pb-28">
                {/* Left — brand block */}
                <div className="flex flex-col justify-end lg:justify-center max-w-[560px] order-2 lg:order-1">
                    <div className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.35em] text-sage uppercase font-medium">
                        Faris Hammadi · The Arena
                    </div>
                    <h1 className="font-display font-bold text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-[0.95] mt-3 lg:mt-4">
                        Build the man
                        <span className="block text-foreground/70 font-light">
                            the world needs.
                        </span>
                    </h1>
                    <p className="font-arabic text-gold text-base sm:text-lg lg:text-xl mt-3 lg:mt-5">
                        القدوة في العمل لا في الكلام
                    </p>
                    <p className="hidden lg:block text-foreground/55 text-sm xl:text-base mt-5 max-w-[440px] leading-relaxed">
                        A modern brotherhood for young men — where strength, character and faith are forged together.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-5 lg:mt-7">
                        <Button
                            onClick={onCTA}
                            variant="ghost"
                            data-testid="hero-cta-walk"
                            className="btn-power text-xs sm:text-sm h-auto"
                        >
                            Walk the Path
                        </Button>
                        <Button
                            variant="ghost"
                            data-testid="hero-cta-watch"
                            className="btn-glass text-xs sm:text-sm h-auto"
                        >
                            Watch Reel
                        </Button>
                    </div>
                </div>

                {/* Right — 3D coverflow */}
                <div
                    className="relative w-full h-full min-h-0 order-1 lg:order-2"
                    style={{ perspective: '1800px' }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        {programs.map((p, i) => {
                            const offset = i - active;
                            const abs = Math.abs(offset);
                            const isCenter = offset === 0;
                            // Responsive translation: tighter on mobile, wider on lg
                            const tx = `calc(${offset} * clamp(110px, 16vw, 220px))`;
                            const rot = offset * -25;
                            const scale = isCenter ? 1 : 1 - abs * 0.12;
                            const z = isCenter ? 60 : 30 - abs * 10;
                            const opacity = abs > 2 ? 0 : 1 - abs * 0.28;

                            return (
                                <motion.button
                                    key={p.id}
                                    onClick={() => setActive(i)}
                                    aria-label={`${p.title} ${p.subtitle}`}
                                    data-testid={`hero-card-${p.id}`}
                                    animate={{
                                        x: tx,
                                        rotateY: rot,
                                        scale,
                                        opacity,
                                        zIndex: z,
                                    }}
                                    transition={{
                                        duration: 0.9,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[170px] sm:w-[210px] md:w-[230px] lg:w-[260px] xl:w-[290px] aspect-[3/4] rounded-2xl overflow-hidden glass-card group"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        boxShadow: isCenter
                                            ? '0 30px 80px -20px hsl(146 50% 36% / 0.4)'
                                            : '0 20px 40px -20px hsl(0 0% 0% / 0.6)',
                                    }}
                                >
                                    <Placeholder
                                        tone={p.tone}
                                        label={p.imageLabel}
                                        overlay={isCenter ? 0.2 : 0.45}
                                        eager={isCenter}
                                    />
                                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 z-[5] text-left bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                                        <div className="text-[0.55rem] sm:text-[0.6rem] tracking-[0.3em] text-sage uppercase font-display font-medium">
                                            {p.number}
                                        </div>
                                        <div className="font-arabic text-gold text-xs sm:text-sm mt-1">
                                            {p.arabic}
                                        </div>
                                        <div className="font-display font-bold text-foreground text-base sm:text-lg leading-tight mt-1">
                                            {p.title}
                                            <span className="block text-foreground/85">
                                                {p.subtitle}
                                            </span>
                                        </div>
                                    </div>
                                    {isCenter && (
                                        <div className="absolute top-3 right-3 z-[6] w-9 h-9 rounded-full bg-primary/90 grid place-items-center text-primary-foreground shadow-glow">
                                            <Play size={12} fill="currentColor" />
                                        </div>
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Counter — bottom-right (responsive position) */}
            <div className="absolute bottom-4 right-5 md:bottom-8 md:right-10 z-20 text-right pointer-events-auto">
                <div className="font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] text-foreground/40 uppercase mb-1 sm:mb-2">
                    Program
                </div>
                <div className="font-display text-foreground text-2xl sm:text-3xl md:text-4xl font-bold leading-none">
                    {String(active + 1).padStart(2, '0')}
                    <span className="text-foreground/30 text-base sm:text-xl md:text-2xl">
                        /{String(total).padStart(2, '0')}
                    </span>
                </div>
                <div className="flex gap-1.5 mt-3 justify-end">
                    <button
                        onClick={prev}
                        data-testid="hero-prev"
                        className="w-9 h-9 md:w-10 md:h-10 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={next}
                        data-testid="hero-next"
                        className="w-9 h-9 md:w-10 md:h-10 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                        aria-label="Next"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Scroll hint — hidden on small screens to save space */}
            <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 items-center gap-2 font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-4 sm:h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
