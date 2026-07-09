import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import HeroCardContent from '@/components/hero/HeroCardContent';
import { heroClasses } from '@/lib/data';
import useBreakpoint from '@/hooks/useBreakpoint';

const TIER_CONFIG = {
    mobile: {
        trackH: 'h-[260px]',
        gap: 8,
        cardMax: 126,
    },
    tablet: {
        trackH: 'h-[340px]',
        gap: 14,
        cardMax: 180,
    },
    desktop: {
        trackH: 'h-[470px]',
        gap: 14,
        cardMax: 340,
    },
};

function getCardWidth(containerW, cfg) {
    const totalGap = (heroClasses.length - 1) * (cfg.gap ?? 12);
    const rowWidth = Math.max(0, containerW - totalGap);
    return Math.min(rowWidth / heroClasses.length, cfg.cardMax ?? rowWidth);
}

/** Level card row — Variation 3 keeps the three hero cards side by side. */
export default function HeroQueueCarousel({ currentIndex, onSelect, tier: tierProp }) {
    const bp = useBreakpoint();
    const tier = tierProp || bp;
    const cfg = TIER_CONFIG[tier] || TIER_CONFIG.desktop;

    const trackRef = useRef(null);
    const [layout, setLayout] = useState({ cardW: cfg.cardMax ?? cfg.cardW ?? 180 });

    useEffect(() => {
        const tierCfg = TIER_CONFIG[tier] || TIER_CONFIG.desktop;

        const updateLayout = () => {
            if (!trackRef.current) return;
            const containerW = trackRef.current.offsetWidth;
            const cardW = getCardWidth(containerW, tierCfg);
            setLayout({ cardW });
        };
        updateLayout();
        window.addEventListener('resize', updateLayout);
        return () => window.removeEventListener('resize', updateLayout);
    }, [tier]);

    return (
        <div
            className={`relative w-full max-w-[100vw] pointer-events-auto ${
                tier === 'mobile' ? 'px-2' : tier === 'tablet' ? 'px-3' : 'px-2 xl:px-4'
            }`}
        >
            <div ref={trackRef} className={`relative ${cfg.trackH} w-full overflow-visible`}>
                {heroClasses.map((item, i) => {
                    const total = heroClasses.length;
                    const containerW = trackRef.current?.offsetWidth || 375;
                    const CARD_W = layout.cardW || getCardWidth(containerW, cfg);
                    const gap = cfg.gap ?? 12;
                    const rowWidth = CARD_W * total + gap * (total - 1);
                    const startX = Math.max(0, (containerW - rowWidth) / 2);
                    const x = startX + i * (CARD_W + gap);
                    const y = tier === 'desktop' ? -10 : tier === 'tablet' ? 34 : 18;
                    const isActive = i === currentIndex;

                    return (
                        <motion.div
                            key={item.id}
                            className="absolute left-0 top-0 cursor-pointer group"
                            style={{
                                width: CARD_W,
                                height: '100%',
                                willChange: 'transform, opacity',
                                transformOrigin: 'center center',
                            }}
                            initial={false}
                            animate={{
                                x,
                                y,
                                rotateZ: 0,
                                scale: isActive ? 1.02 : 0.98,
                                opacity: 1,
                                zIndex: isActive ? 40 : 30,
                            }}
                            whileHover={{
                                y: y - 12,
                                scale: isActive ? 1.06 : 1.03,
                                opacity: 1,
                                zIndex: 50,
                            }}
                            whileTap={{ scale: isActive ? 1.03 : 1 }}
                            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                            onClick={() => onSelect(i)}
                            data-testid={`hero-card-${item.id}`}
                            aria-label={item.headline}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onSelect(i);
                                }
                            }}
                        >
                            <HeroCardContent item={item} tier={tier} isActive={isActive} />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
