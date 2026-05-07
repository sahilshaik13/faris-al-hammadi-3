import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { sceneList } from '@/lib/data';

export const Navigation = ({ activeScene = 1, onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        // when active scene > 1 — nav background solidifies
        setScrolled(activeScene !== 1);
    }, [activeScene]);

    const links = [
        { label: 'Programs', target: 4 },
        { label: 'About', target: 5 },
        { label: 'Camping', target: 7 },
        { label: 'Contact', target: 9 },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[1000] transition-[background-color,backdrop-filter,border-color] duration-500 ease-cinematic
                ${
                    scrolled
                        ? 'bg-[hsl(0_0%_3%/0.92)] backdrop-blur-xl border-b border-[hsl(0_0%_100%/0.06)]'
                        : 'bg-gradient-nav border-b border-transparent'
                }`}
        >
            <div className="flex items-center justify-between px-6 md:px-12 lg:px-14 py-5">
                {/* Logo */}
                <button
                    onClick={() => onNavigate?.(1)}
                    className="flex items-center gap-3 group"
                >
                    <span className="w-7 h-7 rounded-md bg-primary/15 border border-primary/30 grid place-items-center transition-colors duration-300 group-hover:bg-primary/25">
                        <span className="block w-2 h-2 rounded-full bg-primary shadow-glow" />
                    </span>
                    <span className="font-display font-semibold tracking-wide text-foreground text-sm md:text-base">
                        Al-Qudwah
                    </span>
                    <span className="hidden sm:inline text-foreground/30 mx-1">|</span>
                    <span className="hidden sm:inline font-arabic text-gold text-base md:text-lg">
                        القدوة
                    </span>
                </button>

                {/* Center links */}
                <nav className="hidden lg:flex items-center gap-8">
                    {links.map((l) => (
                        <button
                            key={l.label}
                            onClick={() => onNavigate?.(l.target)}
                            className="relative text-sm tracking-wide text-foreground/70 hover:text-foreground transition-colors duration-300 font-display"
                        >
                            {l.label}
                            <span className="absolute -bottom-1 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </button>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => onNavigate?.(9)}
                        className="hidden lg:inline-flex btn-power text-sm h-auto"
                        variant="ghost"
                    >
                        Book Consultation
                    </Button>
                    <button
                        onClick={() => setMobileOpen((v) => !v)}
                        className="lg:hidden w-10 h-10 grid place-items-center rounded-full glass-card text-foreground"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-[hsl(0_0%_100%/0.06)] bg-[hsl(0_0%_3%/0.97)] backdrop-blur-xl px-6 py-6 animate-fade-in">
                    <nav className="flex flex-col gap-4">
                        {links.map((l) => (
                            <button
                                key={l.label}
                                onClick={() => {
                                    onNavigate?.(l.target);
                                    setMobileOpen(false);
                                }}
                                className="text-left font-display text-base text-foreground/80 hover:text-foreground"
                            >
                                {l.label}
                            </button>
                        ))}
                        <Button
                            onClick={() => {
                                onNavigate?.(9);
                                setMobileOpen(false);
                            }}
                            className="btn-power mt-2 self-start"
                            variant="ghost"
                        >
                            Book Consultation
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navigation;
