import React, { useEffect, useRef, useState } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';

const HERO_GRADIENT_COLORS = ['#2e8a56', '#f5f5f5', '#9ec185', '#2e8a56'];

/** Same palette — distinct motion per card (speed, swirl, distortion, scale, rotation, offset). */
const HERO_GRADIENT_MOVEMENT = [
    {
        speed: 1,
        distortion: 0.8,
        swirl: 1,
        scale: 4,
        rotation: 4,
        offsetX: 0.02,
        offsetY: -0.02,
        frame: 60,
    },
    {
        speed: 0.72,
        distortion: 0.95,
        swirl: 1.35,
        scale: 3.6,
        rotation: 28,
        offsetX: 0.14,
        offsetY: -0.1,
        frame: 140,
    },
    {
        speed: 1.28,
        distortion: 0.62,
        swirl: 0.58,
        scale: 4.4,
        rotation: -32,
        offsetX: -0.12,
        offsetY: 0.09,
        frame: 280,
    },
];

/** Stagger WebGL mounts so parallel context creation cannot fail the first card in production. */
const SHADER_MOUNT_STAGGER_MS = 140;

export default function HeroCardGradient({ index = 0, active = true }) {
    const motion = HERO_GRADIENT_MOVEMENT[index % HERO_GRADIENT_MOVEMENT.length];
    const containerRef = useRef(null);
    const [shaderReady, setShaderReady] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let rafId = 0;
        let timerId = 0;

        const tryMount = () => {
            if (cancelled || !containerRef.current) return;

            const { width, height } = containerRef.current.getBoundingClientRect();
            if (width > 0 && height > 0) {
                setShaderReady(true);
                return;
            }

            rafId = window.requestAnimationFrame(tryMount);
        };

        timerId = window.setTimeout(() => {
            rafId = window.requestAnimationFrame(tryMount);
        }, index * SHADER_MOUNT_STAGGER_MS);

        return () => {
            cancelled = true;
            window.clearTimeout(timerId);
            window.cancelAnimationFrame(rafId);
            setShaderReady(false);
        };
    }, [index]);

    return (
        <div ref={containerRef} className="absolute inset-0 overflow-hidden">
            <div className="hero-card-gradient-fallback absolute inset-0" aria-hidden />
            {shaderReady && (
                <MeshGradient
                    key={`hero-mesh-${index}`}
                    colors={HERO_GRADIENT_COLORS}
                    grainMixer={0}
                    grainOverlay={0}
                    maxPixelCount={90000}
                    {...motion}
                    style={{ width: '100%', height: '100%' }}
                />
            )}
            <div
                className="absolute inset-0 pointer-events-none z-[2]"
                style={{ background: `hsl(0 0% 0% / ${active ? 0.12 : 0.38})` }}
                aria-hidden
            />
        </div>
    );
}
