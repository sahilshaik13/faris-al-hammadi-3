import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import useNavAutoHide from '@/hooks/useNavAutoHide';
import { useBooking } from '@/components/booking/BookingProvider';

export const Navigation = ({ activeScene = 1, onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navVisible = useNavAutoHide();
    const { openBooking } = useBooking();

    useEffect(() => {
        setScrolled(activeScene !== 1);
    }, [activeScene]);

    useEffect(() => {
        if (!navVisible) setMobileOpen(false);
    }, [navVisible]);

    const links = [
        { label: 'Retreat', target: 3 },
        { label: 'Classes', target: 5 },
        { label: 'Contact', target: 8 },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[1000] pt-[env(safe-area-inset-top)] will-change-transform transition-[transform,background-color,backdrop-filter] duration-300 ease-cinematic
                ${navVisible ? 'translate-y-0' : '-translate-y-full pointer-events-none'}
                ${
                    scrolled
                        ? 'bg-[hsl(0_0%_3%/0.88)] backdrop-blur-sm'
                        : 'bg-[hsl(0_0%_0%/0.35)] backdrop-blur-sm'
                }`}
            aria-hidden={!navVisible}
        >
            <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14 py-3 sm:py-4 md:py-5">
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
                    <button
                        type="button"
                        onClick={openBooking}
                        className="hidden lg:inline-flex h-11 px-5 py-2 items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-power text-sm"
                    >
                        Book private consultation
                    </button>
                    <button
                        onClick={() => setMobileOpen((v) => !v)}
                        className="lg:hidden w-10 h-10 grid place-items-center rounded-full glass-card text-foreground"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="lg:hidden border-t border-[hsl(0_0%_100%/0.06)] bg-[hsl(0_0%_3%/0.97)] px-6 py-6 animate-fade-in">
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
                        <button
                            type="button"
                            onClick={() => {
                                setMobileOpen(false);
                                openBooking();
                            }}
                            className="inline-flex h-11 px-5 py-2 items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-power mt-2 self-start text-sm"
                        >
                            Book private consultation
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navigation;
