import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const btnClassDefault =
    'w-9 h-9 md:w-10 md:h-10 shrink-0 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors';

const btnClassCompact = 'w-7 h-7 shrink-0 grid place-items-center rounded-full glass-card hover:border-primary/50 transition-colors';

export default function HeroCarouselNav({
    currentIndex,
    total,
    onPrev,
    onNext,
    className = '',
    compact = false,
}) {
    const btnClass = compact ? btnClassCompact : btnClassDefault;
    const iconSize = compact ? 14 : 16;

    return (
        <div
            className={`pointer-events-auto z-30 flex flex-col items-center ${compact ? 'gap-1 pt-0' : 'gap-2 pt-1'} ${className}`.trim()}
        >
            <div className="text-center">
                <div
                    className={`font-display tracking-[0.4em] text-foreground/40 uppercase ${
                        compact ? 'text-[0.48rem] mb-0.5' : 'text-[0.55rem] mb-1'
                    }`}
                >
                    Program
                </div>
                <div
                    className={`font-display text-foreground font-bold leading-none ${
                        compact ? 'text-lg' : 'text-2xl'
                    }`}
                >
                    {String(currentIndex + 1).padStart(2, '0')}
                    <span className={`text-foreground/30 ${compact ? 'text-xs' : 'text-base'}`}>
                        /{String(total).padStart(2, '0')}
                    </span>
                </div>
            </div>
            <div className={`flex justify-center ${compact ? 'gap-1' : 'gap-1.5'}`}>
                <button type="button" onClick={onPrev} data-testid="hero-prev" className={btnClass} aria-label="Previous program">
                    <ChevronLeft size={iconSize} />
                </button>
                <button type="button" onClick={onNext} data-testid="hero-next" className={btnClass} aria-label="Next program">
                    <ChevronRight size={iconSize} />
                </button>
            </div>
        </div>
    );
}
