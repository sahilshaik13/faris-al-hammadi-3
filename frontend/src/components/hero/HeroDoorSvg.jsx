import React from 'react';
import { motion } from 'framer-motion';

export default function HeroDoorSvg({ className = '' }) {
    return (
        <motion.div className={className} aria-hidden>
            <svg viewBox="0 0 320 480" className="h-full w-full" fill="none" preserveAspectRatio="xMidYMax meet">
                <defs>
                    <linearGradient id="heroDoorGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(146 50% 36% / 0.18)" />
                        <stop offset="50%" stopColor="hsl(43 53% 54% / 0.42)" />
                        <stop offset="100%" stopColor="hsl(0 0% 100% / 0.55)" />
                    </linearGradient>
                    <radialGradient id="heroDoorGlow" cx="50%" cy="52%" r="50%">
                        <stop offset="0%" stopColor="hsl(43 53% 54% / 0.38)" />
                        <stop offset="100%" stopColor="hsl(43 53% 54% / 0)" />
                    </radialGradient>
                </defs>
                <ellipse cx="160" cy="268" rx="200" ry="230" fill="url(#heroDoorGlow)" />
                <motion.path
                    d="M40 480 V185 a120 120 0 0 1 240 0 V480"
                    stroke="url(#heroDoorGrad)"
                    strokeWidth="4"
                    fill="hsl(43 53% 54% / 0.14)"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    whileInView={{ pathLength: 1, opacity: 0.65 }}
                    transition={{ duration: 1.6, ease: 'easeOut' }}
                />
                <motion.path
                    d="M70 480 V195 a90 90 0 0 1 180 0 V480"
                    stroke="hsl(0 0% 100% / 0.45)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0.15 }}
                    whileInView={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                />
                <motion.path
                    d="M100 480 V205 a60 60 0 0 1 120 0 V480"
                    stroke="hsl(0 0% 100% / 0.28)"
                    strokeWidth="1.25"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0.1 }}
                    whileInView={{ pathLength: 1, opacity: 0.4 }}
                    transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                />
            </svg>
        </motion.div>
    );
}
