import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';

/**
 * Scene 1 — The Arena (Hero)
 * Voyage-style 3D coverflow carousel with morphing background.
 */
export const Scene1Hero = ({ onCTA }) => {
    const [active, setActive] = useState(2); // start at center card
    const total = programs.length;

    useEffect(() => {
        const id = setInterval(() => {
            setActive((p) => (p + 1) % total);
        }, 5500);
        return () => clearInterval(id);
    }, [total]);

    const next = () => setActive((p) => (p + 1) % total);
    const prev = () => setActive((p) => (p - 1 + total) % total);

    const current = programs[active];

    return (
        <section className="scene bg-background" aria-label="Hero">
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
                        label={`HERO BG · ${current.title} ${current.subtitle}`}
                        overlay={0.55}
                    />
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backdropFilter: 'blur(28px)',
                            background:
                                'linear-gradient(180deg, hsl(0 0% 0% / 0.30), hsl(0 0% 0% / 0.7))',
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Decorative pattern */}
            <div className="absolute inset-0 pattern-islamic opacity-40 pointer-events-none" />

            {/* 3D Coverflow carousel */}
            <div className="relative z-10 h-full w-full flex items-center justify-center">
                <div
                    className="relative h-[58vh] max-h-[520px] w-full max-w-[1100px] flex items-center justify-center"
                    style={{ perspective: '1800px' }}
                >
                    {programs.map((p, i) => {
                        const offset = i - active;
                        const abs = Math.abs(offset);
                        const isCenter = offset === 0;
                        const tx = offset * 240;
                        const rot = offset * -28;
                        const scale = isCenter ? 1 : 1 - abs * 0.12;
                        const z = isCenter ? 60 : 30 - abs * 10;
                        const opacity = abs > 2 ? 0 : 1 - abs * 0.25;

                        return (
                            <motion.button
                                key={p.id}
                                onClick={() => setActive(i)}
                                aria-label={`${p.title} ${p.subtitle}`}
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
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[300px] md:w-[340px] aspect-[3/4] rounded-2xl overflow-hidden glass-card group"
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
                                    overlay={isCenter ? 0.25 : 0.45}
                                />
                                <div className="absolute inset-x-0 bottom-0 p-5 z-[5] text-left bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                                    <div className="text-[0.6rem] tracking-[0.3em] text-sage uppercase font-display font-medium">
                                        {p.number}
                                    </div>
                                    <div className="font-arabic text-gold text-base mt-1">
                                        {p.arabic}
                                    </div>
                                    <div className="font-display font-bold text-foreground text-xl leading-tight mt-1">
                                        {p.title}
                                        <span className="block text-foreground/85">
                                            {p.subtitle}
                                        </span>
                                    </div>
                                </div>
                                {isCenter && (
                                    <div className="absolute top-4 right-4 z-[6] w-10 h-10 rounded-full bg-primary/90 grid place-items-center text-primary-foreground shadow-glow">
                                        <Play size={14} fill="currentColor" />
                                    </div>
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Brand statement — bottom-left */}
            <div className="absolute bottom-10 left-6 md:left-12 z-20 max-w-[420px]">
                <div className="text-[0.65rem] tracking-[0.4em] text-sage uppercase font-display font-medium">
                    Faris Hammadi · The Arena
                </div>
                <h1 className="font-display font-bold text-foreground text-4xl sm:text-5xl lg:text-6xl leading-[0.95] mt-3">
                    Build the man
                    <span className="block text-foreground/70 font-light">
                        the world needs.
                    </span>
                </h1>
                <p className="font-arabic text-gold text-lg md:text-xl mt-3">
                    القدوة في العمل لا في الكلام
                </p>
                <div className="flex gap-3 mt-6">
                    <Button
                        onClick={onCTA}
                        variant="ghost"
                        className="btn-power text-sm"
                    >
                        Walk the Path
                    </Button>
                    <Button
                        variant="ghost"
                        className="btn-glass text-sm"
                    >
                        Watch Reel
                    </Button>
                </div>
            </div>

            {/* Counter — bottom-right */}
            <div className="absolute bottom-10 right-6 md:right-12 z-20 text-right">
                <div className="font-display text-[0.65rem] tracking-[0.4em] text-foreground/40 uppercase mb-2">
                    Program
                </div>
                <div className="font-display text-foreground text-4xl md:text-5xl font-bold leading-none">
                    {String(active + 1).padStart(2, '0')}
                    <span className="text-foreground/30 text-2xl">
                        /{String(total).padStart(2, '0')}
                    </span>
                </div>
                <div className="flex gap-2 mt-4 justify-end">
                    <button
                        onClick={prev}
                        className="w-11 h-11 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={next}
                        className="w-11 h-11 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors"
                        aria-label="Next"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Vertical dot progress — left side */}
            <div className="hidden lg:flex absolute left-12 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
                {programs.map((p, i) => (
                    <button
                        key={p.id}
                        onClick={() => setActive(i)}
                        className="flex items-center gap-3 group"
                        aria-label={`Show ${p.title}`}
                    >
                        <span
                            className={`block transition-all duration-500 rounded-full ${
                                active === i
                                    ? 'w-1 h-8 bg-primary shadow-glow'
                                    : 'w-1 h-1 bg-foreground/30 group-hover:bg-foreground/70'
                            }`}
                        />
                        <span
                            className={`font-display text-[0.65rem] tracking-[0.25em] uppercase transition-colors ${
                                active === i
                                    ? 'text-foreground'
                                    : 'text-foreground/30'
                            }`}
                        >
                            {p.title}
                        </span>
                    </button>
                ))}
            </div>

            {/* Scroll hint */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
