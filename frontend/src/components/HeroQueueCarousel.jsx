import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import BorderGlow from '@/components/BorderGlow';
import { programs } from '@/lib/data';

/** Horizontal queue carousel — same logic as HeroSplit.jsx */
export default function HeroQueueCarousel({ currentIndex, onSelect }) {
    const [isMobile, setIsMobile] = useState(
        typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
    );
    const trackRef = useRef(null);
    const [centerOffset, setCenterOffset] = useState(0);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const updateCenter = () => {
            if (!trackRef.current || !isMobile) {
                setCenterOffset(0);
                return;
            }
            const cardW = Math.min(trackRef.current.offsetWidth * 0.52, 242);
            setCenterOffset(Math.max(0, (trackRef.current.offsetWidth - cardW) / 2));
        };
        updateCenter();
        window.addEventListener('resize', updateCenter);
        return () => window.removeEventListener('resize', updateCenter);
    }, [isMobile]);

    return (
        <div className="relative w-full max-w-[100vw] px-4 sm:px-6 lg:px-8 pointer-events-auto">
            <div
                ref={trackRef}
                className="relative h-[200px] sm:h-[280px] md:h-[360px] w-full overflow-visible"
            >
                {programs.map((program, i) => {
                    const containerW = trackRef.current?.offsetWidth || 375;
                    const CARD_W = isMobile ? Math.min(containerW * 0.52, 210) : 242;
                    const GAP = 20;
                    const STRIDE = CARD_W + GAP;
                    const queuePos =
                        (i - currentIndex + programs.length) % programs.length;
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
                            style={{
                                width: CARD_W,
                                height: '100%',
                                willChange: 'transform, opacity',
                            }}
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
                                <div className="absolute inset-x-0 bottom-0 p-4 z-[5] bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none">
                                    <p className="text-[0.6rem] tracking-[0.28em] text-sage uppercase font-display font-medium">
                                        {program.number}
                                    </p>
                                    <p className="font-arabic text-gold text-sm mt-1">{program.arabic}</p>
                                    <p className="font-display font-bold text-foreground text-base leading-tight mt-1">
                                        {program.title}
                                        <span className="block text-foreground/85 text-sm">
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
