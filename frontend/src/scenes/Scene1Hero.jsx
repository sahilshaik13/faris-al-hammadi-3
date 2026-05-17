import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Placeholder from '@/components/Placeholder';
import { programs } from '@/lib/data';
import { Button } from '@/components/ui/button';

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
                    {/* H-01 & H-02: Reduced blur + Parabolic curve density blur */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                            maskImage: 'radial-gradient(ellipse at bottom, transparent 0%, black 100%)',
                            WebkitMaskImage: 'radial-gradient(ellipse at bottom, transparent 0%, black 100%)',
                            background:
                                'linear-gradient(180deg, hsl(0 0% 0% / 0.45), hsl(0 0% 0% / 0.78))',
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 pattern-islamic opacity-30 pointer-events-none" />

            {/* CAROUSEL LAYER */}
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
                                    /* C-01: Fixed size across all breakpoints */
                                    className="block w-[260px] h-[360px] rounded-2xl overflow-hidden glass-card group relative"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        /* C-02: Glow border effect to carousel cards */
                                        boxShadow: isCenter
                                            ? '0 30px 80px -20px hsl(146 50% 36% / 0.4), 0 0 15px hsl(43 53% 54% / 0.5) inset, 0 0 10px hsl(43 53% 54% / 0.8)'
                                            : '0 20px 40px -20px hsl(0 0% 0% / 0.6), 0 0 5px hsl(43 53% 54% / 0.2) inset',
                                        border: isCenter ? '1px solid hsl(43 53% 54% / 0.4)' : '1px solid hsl(0 0% 100% / 0.1)'
                                    }}
                                >
                                    <Placeholder
                                        tone={p.tone}
                                        label={p.imageLabel}
                                        overlay={isCenter ? 0.2 : 0.45}
                                        eager={isCenter}
                                    />
                                    <div className="absolute inset-x-0 bottom-0 p-4 z-[5] text-left bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                                        <div className="text-[0.6rem] tracking-[0.3em] text-sage uppercase font-display font-medium">
                                            {p.number}
                                        </div>
                                        <div className="font-arabic text-gold text-sm mt-1">
                                            {p.arabic}
                                        </div>
                                        <div className="font-display font-bold text-foreground text-lg leading-tight mt-1">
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

            {/* H-03: TEXT BLOCK REPLACED WITH DOOR SECTION CONTENT */}
            <div className="absolute z-[12] left-0 right-0 bottom-0 px-5 pb-5 sm:px-8 sm:pb-8 lg:left-16 lg:right-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:px-0 lg:pb-0 lg:w-[480px] xl:w-[540px]">
                {/* Glowing arched door SVG positioned behind text */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 z-[-1] flex items-center justify-center pointer-events-none opacity-40 lg:opacity-70"
                >
                    <svg
                        width="320"
                        height="520"
                        viewBox="0 0 320 520"
                        className="max-w-[40vmin] max-h-[60vh] lg:max-w-[100%] lg:max-h-[100%]"
                    >
                        <defs>
                            <linearGradient id="doorGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="hsl(146 50% 36% / 0.05)" />
                                <stop offset="50%" stopColor="hsl(43 53% 54% / 0.30)" />
                                <stop offset="100%" stopColor="hsl(0 0% 100% / 0.55)" />
                            </linearGradient>
                            <radialGradient id="doorGlow" cx="50%" cy="60%" r="50%">
                                <stop offset="0%" stopColor="hsl(43 53% 54% / 0.55)" />
                                <stop offset="100%" stopColor="hsl(43 53% 54% / 0)" />
                            </radialGradient>
                        </defs>
                        <ellipse cx="160" cy="320" rx="200" ry="240" fill="url(#doorGlow)" />
                        <motion.path
                            d="M40 510 V200 a120 120 0 0 1 240 0 V510"
                            stroke="url(#doorGrad)"
                            strokeWidth="2"
                            fill="hsl(43 53% 54% / 0.06)"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1.6, ease: 'easeOut' }}
                        />
                        <motion.path
                            d="M70 510 V210 a90 90 0 0 1 180 0 V510"
                            stroke="hsl(0 0% 100% / 0.18)"
                            strokeWidth="1"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                        />
                        <motion.path
                            d="M100 510 V220 a60 60 0 0 1 120 0 V510"
                            stroke="hsl(0 0% 100% / 0.10)"
                            strokeWidth="1"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                        />
                    </svg>
                </motion.div>

                {/* Migrated text content */}
                <div className="text-center lg:text-left pt-20 lg:pt-0">
                    <div className="font-arabic text-gold text-base sm:text-lg lg:text-2xl mb-2 sm:mb-3">
                        الباب مفتوح
                    </div>
                    <h1 className="font-display font-bold text-foreground text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] leading-[0.9] tracking-tight">
                        Walk
                        <span className="block text-foreground/65 font-light italic">
                            the Path.
                        </span>
                    </h1>
                    <p className="text-foreground/65 mt-3 sm:mt-4 max-w-sm mx-auto lg:mx-0 text-xs sm:text-sm md:text-base leading-relaxed">
                        The door is open. The work is yours.
                        <br className="hidden sm:inline" />
                        Step through when you’re ready.
                    </p>
                    
                    {/* H-04: Calendly Book Now button */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-4 lg:mt-6">
                        <a
                            href="#calendly-placeholder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 px-4 py-2 items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-power text-xs sm:text-sm"
                            data-testid="hero-cta-book-now"
                        >
                            Book Now
                        </a>
                        <Button
                            variant="ghost"
                            onClick={onCTA}
                            data-testid="hero-cta-walk"
                            className="btn-glass text-xs sm:text-sm h-10"
                        >
                            Browse Programs
                        </Button>
                    </div>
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

            {/* Mobile counter + nav */}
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

            <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 items-center gap-2 font-display text-[0.55rem] sm:text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40 animate-drift">
                <span className="w-px h-4 sm:h-6 bg-foreground/30" />
                Scroll
            </div>
        </section>
    );
};

export default Scene1Hero;
