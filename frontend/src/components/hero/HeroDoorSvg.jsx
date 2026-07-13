import React, { useId } from 'react';
import { motion } from 'framer-motion';

export default function HeroDoorSvg({ className = '' }) {
    const instanceId = useId().replace(/:/g, '');
    const gradientId = `heroDoorGrad-${instanceId}`;
    const glowId = `heroDoorGlow-${instanceId}`;
    const maskId = `heroDoorTextMask-${instanceId}`;
    const blurId = `heroDoorMaskBlur-${instanceId}`;

    return (
        <motion.div className={className} aria-hidden>
            <svg viewBox="0 0 320 480" className="h-full w-full" fill="none" preserveAspectRatio="xMidYMax meet">
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(146 50% 36% / 0.18)" />
                        <stop offset="50%" stopColor="hsl(43 53% 54% / 0.42)" />
                        <stop offset="100%" stopColor="hsl(0 0% 100% / 0.55)" />
                    </linearGradient>
                    <radialGradient id={glowId} cx="50%" cy="52%" r="50%">
                        <stop offset="0%" stopColor="hsl(43 53% 54% / 0.38)" />
                        <stop offset="100%" stopColor="hsl(43 53% 54% / 0)" />
                    </radialGradient>
                    <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="18" />
                    </filter>
                    <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="480">
                        <rect width="320" height="480" fill="white" />
                        <rect
                            x="46"
                            y="118"
                            width="228"
                            height="316"
                            rx="42"
                            fill="black"
                            opacity="0.76"
                            filter={`url(#${blurId})`}
                        />
                    </mask>
                </defs>
                <g mask={`url(#${maskId})`}>
                <ellipse className="hero-door-glow" cx="160" cy="268" rx="200" ry="230" fill={`url(#${glowId})`} />
                <motion.path
                    className="hero-door-shell hero-door-shell--outer"
                    d="M40 480 V185 a120 120 0 0 1 240 0 V480"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="4"
                    fill="hsl(43 53% 54% / 0.14)"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    whileInView={{ pathLength: 1, opacity: 0.65 }}
                    transition={{ duration: 1.6, ease: 'easeOut' }}
                />
                <motion.path
                    className="hero-door-shell hero-door-shell--middle"
                    d="M70 480 V195 a90 90 0 0 1 180 0 V480"
                    stroke="hsl(0 0% 100% / 0.45)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0.15 }}
                    whileInView={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                />
                <motion.path
                    className="hero-door-shell hero-door-shell--inner"
                    d="M100 480 V205 a60 60 0 0 1 120 0 V480"
                    stroke="hsl(0 0% 100% / 0.28)"
                    strokeWidth="1.25"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0.1 }}
                    whileInView={{ pathLength: 1, opacity: 0.4 }}
                    transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                />
                <path
                    className="hero-door-tracer hero-door-tracer--gold"
                    d="M40 480 V185 a120 120 0 0 1 240 0 V480"
                />
                <path
                    className="hero-door-tracer hero-door-tracer--green"
                    d="M70 480 V195 a90 90 0 0 1 180 0 V480"
                />
                <circle className="hero-door-apex hero-door-apex--outer" cx="160" cy="65" r="5" />
                <circle className="hero-door-apex hero-door-apex--inner" cx="160" cy="105" r="3" />
                </g>
            </svg>
        </motion.div>
    );
}
