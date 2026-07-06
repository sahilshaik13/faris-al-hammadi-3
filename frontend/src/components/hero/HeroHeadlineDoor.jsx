import React from 'react';
import HeroDoorSvg from '@/components/hero/HeroDoorSvg';

const DOOR_BY_TIER = {
    mobile: 'hero-door-frame hero-door-frame--mobile pointer-events-none absolute left-1/2 bottom-0 w-[min(100%,260px)] h-[min(calc(var(--app-vh-unit,1vh)*42),340px)] opacity-50',
    tablet: 'hero-door-frame pointer-events-none absolute left-0 bottom-0 w-[min(100%,280px)] h-[min(38vh,300px)] opacity-50',
    desktop:
        'hero-door-frame pointer-events-none absolute z-0 left-[-22%] bottom-0 h-[clamp(300px,46vh,460px)] w-[138%] min-w-[360px] max-w-[560px]',
};

export default function HeroHeadlineDoor({ tier = 'desktop', children }) {
    return (
        <div className="hero-headline-door relative w-full">
            <HeroDoorSvg className={DOOR_BY_TIER[tier] ?? DOOR_BY_TIER.desktop} />
            <div className="relative z-10 flex w-full flex-col items-center text-center">{children}</div>
        </div>
    );
}
