import React from 'react';
import { MeshGradient } from '@paper-design/shaders-react';

const HERO_GRADIENT_COLORS = ['#2e8a56', '#f5f5f5', '#9ec185', '#2e8a56'];

const FITNESS_GRADIENT = {
    colors: ['#ffffff', '#6345457d', '#b7dc84', '#e9eee2'],
    distortion: 0.75,
    swirl: 0.09,
    grainMixer: 0,
    grainOverlay: 0,
    speed: 1,
    scale: 2,
    rotation: 8,
};

const FULFILLMENT_GRADIENT = {
    colors: ['#ffffff', '#6345457d', '#ffa200', '#f2ff0070'],
    distortion: 0.75,
    swirl: 0.09,
    grainMixer: 0,
    grainOverlay: 0,
    speed: 1,
    scale: 2,
    rotation: 8,
};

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

const CARD_GRADIENTS = {
    1: FITNESS_GRADIENT,
    2: FULFILLMENT_GRADIENT,
};

export default function HeroCardGradient({ index = 0, active = true }) {
    const motion = HERO_GRADIENT_MOVEMENT[index % HERO_GRADIENT_MOVEMENT.length];
    const gradient = CARD_GRADIENTS[index] ?? {
        colors: HERO_GRADIENT_COLORS,
        grainMixer: 0,
        grainOverlay: 0,
        ...motion,
    };

    return (
        <div className="absolute inset-0 overflow-hidden">
            <MeshGradient
                width={1280}
                height={720}
                maxPixelCount={90000}
                {...gradient}
                style={{ width: '100%', height: '100%' }}
            />
            <div
                className="absolute inset-0 pointer-events-none z-[2]"
                style={{ background: `hsl(0 0% 0% / ${active ? 0.1 : 0.16})` }}
                aria-hidden
            />
        </div>
    );
}
