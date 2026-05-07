import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';

/**
 * Scene 1 — The Arena (Hero)
 *
 * Two responsive layouts coexist using absolute positioning layers (NOT a grid),
 * so post-load reflow can't drift the carousel away from its centred position:
 *
 *   • Mobile / tablet: carousel is centred to the section's vertical midline
 *     via `absolute inset-0 flex items-center`. Text block lives in its own
 *     absolute layer pinned to the bottom.
 *
 *   • Desktop (lg+): carousel sits on the right half of the section; text
 *     block sits on the left half, vertically centred.
 *
 * The card stage uses a fixed-height inner container so cards always render
 * on a stable midline regardless of font/image load timing.
 */
export const Scene1Hero = ({ onCTA }) => {
    const [active, setActive] = useState(2);
    const [viewportW, setViewportW] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 1280,
    );
    const total = programs.length;
    const current = programs[active];

    useEffect(() => {
        const id = setInterval(() => setActive((p) => (p + 1) % total), 5500);
        return () => clearInterval(id);
    }, [total]);

    useEffect(() => {
        const onResize = () => setViewportW(window.innerWidth);
        window.addEventListener('resize', onResize, { passive: true });
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const next = () => setActive((p) => (p + 1) % total);
    const prev = () => setActive((p) => (p - 1 + total) % total);
    const isLg = viewportW >= 1024;
    const spacing = isLg
        ? Math.max(140, Math.min(viewportW * 0.13, 220))
        : Math.max(96, Math.min(viewportW * 0.18, 170));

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

            {/* CAROUSEL LAYER — fills the section so cards align to its true
                vertical midline on every breakpoint. On lg+ the layer shifts
                to the right half, leaving the left for the text block.
                Uses % units (h-full) so it tracks resize / dvh changes 1:1. */}
            <div
                className="absolute inset-0 lg:left-[44%] lg:right-0 z-[11] flex items-center justify-center pointer-events-none"
                style={{ perspective: '1800px' }}
            >
                <div className="relative w-full h-full pointer-events-auto">
                    {programs.map((p, i) => {
                        const offset = i - active;
                        const abs = Math.abs(offset);
                        const isCenter = offset === 0;
                        const tx = offset * spacing;
                        const rot = offset * -25;
                        const scale = isCenter ? 1 : 1 - abs * 0.1;
                        const z = isCenter ? 60 : 30 - abs * 10;
                        const opacity = abs > 2 ? 0 : 1 - abs * 0.28;

                        return (
                            // Wrapper handles the centering (Tailwind translate);
                            // Framer Motion's inline `transform` lives on the
                            // inner motion.button so it can never override the
                            // -translate-x-1/2 / -translate-y-1/2 centering.
                            <div
                                key={p.id}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                style={{ zIndex: z }}
                            >
                                <motion.button
                                    onClick={() => setActive(i)}
                                    aria-label={`${p.title} ${p.subtitle}`}
                                    data-testid={`hero-card-${p.id}`}
                                    animate={{ x: tx, rotateY: rot, scale, opacity }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 120,
                                        damping: 18,
                                        mass: 0.7,
                                    }}
                                    className="block w-[200px] sm:w-[232px] md:w-[244px] lg:w-[260px] xl:w-[290px] aspect-[3/4] rounded-2xl overflow-hidden glass-card group"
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
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* TEXT BLOCK — pinned to the very bottom on mobile so it cannot
                push the carousel off centre. On lg+ becomes a vertically
                centred block on the left half. */}
            <div className="absolute z-[12] left-0 right-0 bottom-0 px-5 pb-5 sm:px-8 sm:pb-8 lg:left-16 lg:right-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:px-0 lg:pb-0 lg:max-w-[480px] xl:max-w-[540px]">
                <div className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.35em] text-sage uppercase font-medium">
                    Faris Hammadi · The Arena
                </div>
                <h1 className="font-display font-bold text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-[0.95] mt-2.5 lg:mt-3">
                    Build the man
                    <span className="block text-foreground/70 font-light">
                        the world needs.
                    </span>
                </h1>
                <p className="font-arabic text-gold text-base sm:text-lg lg:text-xl mt-2.5 lg:mt-4">
                    القدوة في العمل لا في الكلام
                </p>
                <p className="hidden lg:block text-foreground/55 text-sm xl:text-base mt-4 max-w-[440px] leading-relaxed">
                    A modern brotherhood for young men — where strength, character and faith are forged together.
                </p>
                <div className="flex flex-wrap gap-3 mt-4 lg:mt-6">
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

            {/* Counter — bottom-right (responsive position) */}
            <div className="absolute bottom-4 right-5 md:bottom-8 md:right-10 z-20 text-right pointer-events-auto hidden sm:block">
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

            {/* Mobile counter + nav — pinned to top-right above the carousel */}
            <div className="sm:hidden absolute z-20 right-4 top-4 flex flex-col items-end gap-2 pointer-events-auto">
                <div className="text-right">
                    <div className="font-display text-[0.55rem] tracking-[0.4em] text-foreground/40 uppercase mb-1">
                        Program
                    </div>
                    <div className="font-display text-foreground text-2xl font-bold leading-none">
                        {String(active + 1).padStart(2, '0')}
                        <span className="text-foreground/30 text-base">
                            /{String(total).padStart(2, '0')}
                        </span>
                    </div>
                </div>
                <div className="flex gap-1.5">
                    <button
                        onClick={prev}
                        aria-label="Previous"
                        className="w-9 h-9 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={next}
                        aria-label="Next"
                        className="w-9 h-9 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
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
