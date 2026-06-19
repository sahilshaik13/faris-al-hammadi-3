import React from 'react';
import { getImageForLabel } from '@/lib/images';

/**
 * Placeholder / Image component.
 * If `label` matches an entry in /lib/images.js, renders the real photograph
 * (cover-fitted, with the requested overlay & optional grain).
 * Otherwise falls back to the elegant gradient placeholder with scene-tagged label.
 *
 * tone: 'tone-athlete' | 'tone-scholar' | 'tone-outdoor' | undefined
 * eager: when true, image loads immediately with high fetch priority
 *        (use for above-the-fold / active hero card).
 */
export const Placeholder = ({
    label = 'IMAGE PLACEHOLDER',
    tone = '',
    className = '',
    showGrain = true,
    overlay = 0.3,
    objectPosition = 'center',
    alt = '',
    eager = false,
    children,
}) => {
    const realImage = getImageForLabel(label);

    if (realImage) {
        return (
            <div className={`placeholder-image is-real ${className}`}>
                <img
                    src={realImage}
                    alt={alt || label}
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={eager ? 'high' : 'auto'}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition }}
                />
                {showGrain && <div className="grain-only z-[3]" />}
                <div
                    className="absolute inset-0 z-[2] pointer-events-none"
                    style={{ background: `hsl(0 0% 0% / ${overlay})` }}
                />
                {children}
            </div>
        );
    }

    return (
        <div
            className={`placeholder-image ${tone} ${
                showGrain ? 'grain-overlay' : ''
            } ${className}`}
        >
            <div className="ph-label">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.4"
                    />
                    <path
                        d="M3 16l5-5 5 5 3-3 5 5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                    />
                    <circle cx="9" cy="9" r="1.5" fill="currentColor" />
                </svg>
                <span className="font-display">{label}</span>
            </div>
            <div
                className="absolute inset-0 z-[2] pointer-events-none"
                style={{ background: `hsl(0 0% 0% / ${overlay})` }}
            />
            {children}
        </div>
    );
};

export default Placeholder;
