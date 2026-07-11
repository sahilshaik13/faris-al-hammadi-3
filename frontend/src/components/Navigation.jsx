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
            className={`site-nav-header fixed top-0 left-0 right-0 z-[1000] w-full max-w-full pt-[env(safe-area-inset-top,0px)] will-change-transform transition-[transform,background-color,backdrop-filter] duration-300 ease-cinematic
                ${navVisible ? 'translate-y-0' : '-translate-y-full pointer-events-none'}
                ${
                    scrolled
                        ? 'bg-[hsl(0_0%_3%/0.92)] backdrop-blur-md border-b border-[hsl(0_0%_100%/0.08)]'
                        : 'bg-[hsl(0_0%_0%/0.55)] backdrop-blur-md border-b border-[hsl(0_0%_100%/0.12)]'
                }`}
            aria-hidden={!navVisible}
        >
            <div className="site-nav-bar">
                <button
                    onClick={() => onNavigate?.(1)}
                    className="site-nav-brand flex h-10 w-fit max-w-full shrink-0 items-center gap-2 group"
                >
                    <span className="site-nav-brand-logo flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/15 transition-colors duration-300 group-hover:bg-primary/25">
                        <span className="block h-2 w-2 rounded-full bg-primary shadow-glow" />
                    </span>
                    <span className="truncate font-display text-sm font-semibold leading-none tracking-wide text-foreground md:text-base">
                        Al-Qudwah
                    </span>
                    <span className="hidden sm:inline text-foreground/30 mx-1">|</span>
                    <span className="hidden sm:inline font-arabic text-gold text-base md:text-lg">
                        القدوة
                    </span>
                </button>

                <nav className="site-nav-links items-center gap-8">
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

                <div className="site-nav-actions flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={openBooking}
                        className="hidden lg:inline-flex h-11 px-5 py-2 items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-power text-sm"
                    >
                        Book private consultation
                    </button>
                    <button
                        onClick={() => setMobileOpen((v) => !v)}
                        className="site-nav-menu-btn lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-foreground sm:h-10 sm:w-10"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="site-nav-mobile-panel lg:hidden border-t border-[hsl(0_0%_100%/0.06)] bg-[hsl(0_0%_3%/0.97)] px-[max(1.5rem,env(safe-area-inset-left,0px))] pr-[max(1.5rem,env(safe-area-inset-right,0px))] py-6 animate-fade-in">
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
