import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import BorderGlow from '@/components/BorderGlow';
import HeroCardGradient from '@/components/hero/HeroCardGradient';
import HeroCardContent from '@/components/hero/HeroCardContent';
import { heroClasses } from '@/lib/data';
import useBreakpoint from '@/hooks/useBreakpoint';

const CENTER_ANGLE = 90;
const SIDE_ANGLE = 52;

const TIER_CONFIG = {
    mobile: {
        layout: 'arc-flat',
        trackH: 'h-[198px]',
        cardMax: 168,
        cardRatio: 0.48,
        arcRadius: 210,
        borderRadius: 16,
    },
    tablet: {
        layout: 'arc',
        trackH: 'h-[360px]',
        cardMax: 248,
        cardRatio: 0.5,
        arcRadius: 360,
        borderRadius: 24,
    },
    desktop: {
        layout: 'arc',
        trackH: 'h-[420px]',
        cardW: 300,
        arcRadius: 500,
        borderRadius: 24,
    },
};

function getSlotPosition(queuePos, total) {
    return queuePos > Math.floor(total / 2) ? queuePos - total : queuePos;
}

function getCardWidth(containerW, cfg) {
    if (cfg.cardW) return cfg.cardW;
    const ratioWidth = containerW * (cfg.cardRatio ?? 0.4);
    return Math.min(ratioWidth, cfg.cardMax ?? ratioWidth);
}

function getLinearLayout(slotPos, containerW, cardW, gap) {
    const centerOffset = Math.max(0, (containerW - cardW) / 2);
    const translateX = centerOffset + slotPos * (cardW + gap);
    const isActive = slotPos === 0;

    return {
        x: translateX,
        y: 0,
        rotateZ: 0,
        scale: 1,
        opacity: isActive ? 1 : 0.55,
        zIndex: 50 - Math.abs(slotPos),
        isActive,
    };
}

function getArcAngle(slotPos) {
    if (slotPos === 0) return CENTER_ANGLE;
    if (slotPos < 0) return SIDE_ANGLE;
    return 180 - SIDE_ANGLE;
}

function getArcLayout(slotPos, containerW, cardW, radius) {
    const angleDeg = getArcAngle(slotPos);
    const angleRad = (angleDeg * Math.PI) / 180;
    const cx = containerW / 2;
    const circleCenterY = radius;

    const centerX = cx + radius * Math.cos(angleRad);
    const centerY = circleCenterY - radius * Math.sin(angleRad);

    const x = centerX - cardW / 2;
    const y = centerY;

    const isActive = slotPos === 0;
    const drop = centerY / radius;
    const scale = isActive ? 1 : 0.9 - drop * 0.04;
    const opacity = isActive ? 1 : 0.58 - drop * 0.08;
    const zIndex = isActive ? 50 : 48 - Math.abs(slotPos);
    const rotateZ = isActive ? 0 : (CENTER_ANGLE - angleDeg) * 0.35;

    return { x, y, rotateZ, scale, opacity, zIndex, isActive };
}

function getArcLayoutFlat(slotPos, containerW, cardW, radius) {
    const arc = getArcLayout(slotPos, containerW, cardW, radius);
    return { ...arc, y: 0 };
}

function getCardLayout(slotPos, containerW, cardW, cfg) {
    if (cfg.layout === 'linear') {
        return getLinearLayout(slotPos, containerW, cardW, cfg.gap ?? 14);
    }
    if (cfg.layout === 'arc-flat') {
        return getArcLayoutFlat(slotPos, containerW, cardW, cfg.arcRadius ?? 300);
    }
    return getArcLayout(slotPos, containerW, cardW, cfg.arcRadius ?? 300);
}

/** Hero carousel — flat-bottom arc on mobile, full arc on tablet/desktop. */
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
                tier === 'mobile' ? 'px-3' : tier === 'tablet' ? 'px-3' : 'px-2 xl:px-4'
            }`}
        >
            <div ref={trackRef} className={`relative ${cfg.trackH} w-full overflow-visible`}>
                {heroClasses.map((item, i) => {
                    const total = heroClasses.length;
                    const queuePos = (i - currentIndex + total) % total;
                    const slotPos = getSlotPosition(queuePos, total);
                    const containerW = trackRef.current?.offsetWidth || 375;
                    const CARD_W = layout.cardW || getCardWidth(containerW, cfg);

                    const { x, y, rotateZ, scale, opacity, zIndex, isActive } = getCardLayout(
                        slotPos,
                        containerW,
                        CARD_W,
                        cfg
                    );

                    const isFlatArc = cfg.layout === 'arc-flat';

                    return (
                        <motion.div
                            key={item.id}
                            className={`absolute left-0 cursor-pointer group ${
                                isFlatArc ? 'bottom-0' : 'top-0'
                            }`}
                            style={{
                                width: CARD_W,
                                height: '100%',
                                willChange: 'transform, opacity',
                                transformOrigin: isFlatArc ? '50% 100%' : 'center center',
                            }}
                            initial={false}
                            animate={{ x, y, rotateZ, scale, opacity, zIndex }}
                            transition={{
                                duration: cfg.layout === 'linear' ? 0.38 : 0.45,
                                ease: [0.4, 0, 0.2, 1],
                            }}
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
                            <BorderGlow
                                glowColor="146 50 36"
                                backgroundColor="rgba(10,10,10,0.6)"
                                borderRadius={cfg.borderRadius ?? 24}
                                className="w-full h-full text-left"
                                animated={false}
                                colors={['#10b981', '#047857', '#064e3b']}
                            >
                                <HeroCardGradient index={i} active={isActive} />
                                <HeroCardContent item={item} tier={tier} isActive={isActive} />
                            </BorderGlow>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
