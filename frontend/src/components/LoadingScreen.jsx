import React from 'react';
import { BrandLogo } from '@/components/BrandLogo';

export const LoadingScreen = ({ progress = 0, stage = 'Preparing experience' }) => {
    const clamped = Math.max(0, Math.min(100, Math.round(progress)));

    return (
        <div className="fixed inset-0 z-[2000] bg-background flex items-center justify-center">
            <div className="absolute inset-0 pattern-islamic opacity-35 pointer-events-none" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vmin] h-[62vmin] rounded-full bg-primary/12 blur-[130px] pointer-events-none" />

            <div className="relative z-10 text-center px-6">
                <div className="inline-flex items-center justify-center mb-4">
                    <BrandLogo size="loading" className="animate-pulse-glow" />
                </div>
                <p className="font-display text-foreground/60 text-xs sm:text-sm tracking-[0.3em] uppercase">
                    {stage}
                </p>
                <div className="mt-6 mx-auto w-52 h-1 rounded-full bg-foreground/15 overflow-hidden">
                    <div
                        className="h-full bg-primary transition-[width] duration-300 ease-out"
                        style={{ width: `${clamped}%` }}
                    />
                </div>
                <p className="mt-2 font-display text-foreground/45 text-[0.7rem] tracking-[0.18em] uppercase">
                    {clamped}% loaded
                </p>
            </div>
        </div>
    );
};

export default LoadingScreen;
