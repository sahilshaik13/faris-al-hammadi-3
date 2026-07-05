import React from 'react';
import { MeshGradient } from '@paper-design/shaders-react';

const HERO_GRADIENT_COLORS = ['#2e8a56', '#f5f5f5', '#9ec185', '#2e8a56'];

/** Same palette — distinct motion per card (speed, swirl, distortion, scale, rotation, offset). */
const HERO_GRADIENT_MOVEMENT = [
    {
        speed: 1,
        distortion: 0.8,
        swirl: 1,
        scale: 4,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        frame: 0,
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

export default function HeroCardGradient({ index = 0, active = true }) {
    const motion = HERO_GRADIENT_MOVEMENT[index % HERO_GRADIENT_MOVEMENT.length];

    return (
        <div className="absolute inset-0 overflow-hidden">
            <MeshGradient
                colors={HERO_GRADIENT_COLORS}
                grainMixer={0}
                grainOverlay={0}
                maxPixelCount={90000}
                {...motion}
                style={{ width: '100%', height: '100%' }}
            />
            <div
                className="absolute inset-0 pointer-events-none z-[2]"
                style={{ background: `hsl(0 0% 0% / ${active ? 0.12 : 0.38})` }}
                aria-hidden
            />
        </div>
    );
}
