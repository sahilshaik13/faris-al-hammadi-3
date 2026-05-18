// ------------------------------------------------------------------
// Image asset registry — single source of truth for real photography.
// Each PRD image label maps to a public-served image OR null (gradient fallback).
// Files live in /app/frontend/public/images/ so they resolve from the site root.
// ------------------------------------------------------------------

const FARIS_THOBE = '/images/faris-thobe-portrait.png';
const QURAN_READING = '/images/quran-reading.png';
const DEADLIFT = '/images/deadlift.png';
const KETTLEBELL = '/images/kettlebell.png';
const RETREAT_NIGHT =
    'https://images.unsplash.com/photo-1772289838390-0512d71300c3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600';

// Stable preload list for startup warm-cache.
export const criticalImageAssets = [
    FARIS_THOBE,
    QURAN_READING,
    DEADLIFT,
    KETTLEBELL,
    RETREAT_NIGHT,
];

/**
 * Map of PRD image labels → real image URL (or null for gradient).
 * Multiple labels may share the same source if the photography fits the role.
 */
export const imageMap = {
    'Image 6 — Kettlebell squat': KETTLEBELL,
    'Image 7 — Barbell overhead': KETTLEBELL,
    'Image 9 — Deadlift starting position': DEADLIFT,
    'Image 13 — Rowing → outdoor': null, // outdoor — gradient placeholder works better
    'Image 13 — Retreat at dusk (sky)': RETREAT_NIGHT,
    'Image 14 — Thobe portrait': FARIS_THOBE,
    'Image 14 — Faris Hammadi (thobe portrait)': FARIS_THOBE,
    'Image 15 — Quran reading': QURAN_READING,
    'Image 16 — Faris speaking at mic': FARIS_THOBE,
    'Image 16 — Speaking at mic': FARIS_THOBE,
    'Image 17 — Open doorway / horizon': null, // door scene — let cinematic gradient + arched SVG carry the look
};

/** Get an image URL for a given PRD label, or null if no real image is mapped. */
export const getImageForLabel = (label) => imageMap[label] ?? null;
