import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import BorderGlow from '@/components/BorderGlow';
import { programs } from '@/lib/data';
import useBreakpoint from '@/hooks/useBreakpoint';

const TIER_CONFIG = {
    mobile: {
        trackH: 'h-[198px]',
        cardMax: 168,
        cardRatio: 0.48,
        center: true,
        gap: 14,
        label: 'text-[0.5rem] tracking-[0.22em]',
        arabic: 'text-xs mt-0.5',
        title: 'text-sm leading-tight mt-0.5',
        subtitle: 'text-xs',
        pad: 'p-2.5',
    },
    tablet: {
        trackH: 'h-[258px]',
        cardMax: 188,
        cardRatio: 0.46,
        center: true,
        gap: 16,
        label: 'text-[0.52rem] tracking-[0.24em]',
        arabic: 'text-xs mt-0.5',
        title: 'text-[0.95rem] leading-tight mt-0.5',
        subtitle: 'text-xs',
        pad: 'p-3',
    },
    desktop: {
        trackH: 'h-[360px]',
        cardW: 242,
        center: false,
        gap: 20,
        label: 'text-[0.6rem] tracking-[0.28em]',
        arabic: 'text-sm mt-1',
        title: 'text-base leading-tight mt-1',
        subtitle: 'text-sm',
        pad: 'p-4',
    },
};

/** Horizontal queue carousel — layout math split by mobile / tablet / desktop tier. */
export default function HeroQueueCarousel({ currentIndex, onSelect, tier: tierProp }) {
    const bp = useBreakpoint();
    const tier = tierProp || bp;
    const cfg = TIER_CONFIG[tier] || TIER_CONFIG.desktop;

    const trackRef = useRef(null);
    const [centerOffset, setCenterOffset] = useState(0);

    useEffect(() => {
        if (!cfg.center) {
            setCenterOffset(0);
            return;
        }
        const updateCenter = () => {
            if (!trackRef.current) return;
            const cardW = Math.min(trackRef.current.offsetWidth * cfg.cardRatio, cfg.cardMax);
            setCenterOffset(Math.max(0, (trackRef.current.offsetWidth - cardW) / 2));
        };
        updateCenter();
        window.addEventListener('resize', updateCenter);
        return () => window.removeEventListener('resize', updateCenter);
    }, [cfg.center, cfg.cardMax, cfg.cardRatio, tier]);

    return (
        <div
            className={`relative w-full max-w-[100vw] pointer-events-auto ${
                tier === 'mobile' ? 'px-3' : tier === 'tablet' ? 'px-5' : 'px-4 tablet:px-6 desktop:px-8'
            }`}
        >
            <div ref={trackRef} className={`relative ${cfg.trackH} w-full overflow-visible`}>
                {programs.map((program, i) => {
                    const containerW = trackRef.current?.offsetWidth || 375;
                    const CARD_W = cfg.cardW ?? Math.min(containerW * cfg.cardRatio, cfg.cardMax);
                    const GAP = cfg.gap ?? 20;
                    const STRIDE = CARD_W + GAP;
                    const queuePos = (i - currentIndex + programs.length) % programs.length;
                    const isBehind = queuePos > Math.floor(programs.length / 2);
                    const baseX = isBehind ? -(CARD_W + GAP) : queuePos * STRIDE;
                    const translateX = baseX + centerOffset;
                    const isActive = queuePos === 0;
                    const opacity = isBehind ? 0 : queuePos > 2 ? 0 : isActive ? 1 : 0.55;
                    const zIndex = 50 - queuePos;

                    return (
                        <motion.div
                            key={program.id}
                            className="absolute top-0 left-0 cursor-pointer group"
                            style={{ width: CARD_W, height: '100%', willChange: 'transform, opacity' }}
                            initial={false}
                            animate={{ x: translateX, opacity, zIndex }}
                            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
                            onClick={() => onSelect(i)}
                            data-testid={`hero-card-${program.id}`}
                            aria-label={`${program.title} ${program.subtitle}`}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onSelect(i);
                                }
                            }}
                        >
                            <BorderGlow
                                glowColor="146 50 36"
                                backgroundColor="rgba(10,10,10,0.6)"
                                borderRadius={16}
                                className="w-full h-full text-left"
                                animated={false}
                                colors={['#10b981', '#047857', '#064e3b']}
                            >
                                <Placeholder
                                    tone={program.tone}
                                    label={program.imageLabel}
                                    overlay={isActive ? 0.2 : 0.45}
                                    eager={isActive}
                                    className="w-full h-full"
                                />
                                <div
                                    className={`absolute inset-x-0 bottom-0 z-[5] bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none ${cfg.pad}`}
                                >
                                    <p className={`text-sage uppercase font-display font-medium ${cfg.label}`}>
                                        {program.number}
                                    </p>
                                    <p className={`font-arabic text-gold ${cfg.arabic}`}>{program.arabic}</p>
                                    <p className={`font-display font-bold text-foreground ${cfg.title}`}>
                                        {program.title}
                                        <span className={`block text-foreground/85 ${cfg.subtitle}`}>
                                            {program.subtitle}
                                        </span>
                                    </p>
                                </div>
                            </BorderGlow>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
