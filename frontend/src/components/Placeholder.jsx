import React from 'react';

/**
 * Placeholder image component.
 * Visually elegant gradient block with scene-tagged label.
 * tone: 'tone-athlete' | 'tone-scholar' | 'tone-outdoor' | undefined
 */
export const Placeholder = ({
    label = 'IMAGE PLACEHOLDER',
    tone = '',
    className = '',
    showGrain = true,
    overlay = 0.3,
    children,
}) => {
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
            {/* user-controlled dark overlay */}
            <div
                className="absolute inset-0 z-[2] pointer-events-none"
                style={{ background: `hsl(0 0% 0% / ${overlay})` }}
            />
            {children}
        </div>
    );
};

export default Placeholder;
