// ------------------------------------------------------------------
// Image asset registry — PRD labels → Supabase Storage (faris-al-hammadi)
// ------------------------------------------------------------------

import { getStoragePublicUrl, isSupabaseStorageConfigured } from '@/lib/supabaseStorage';

/** Object paths inside bucket `faris-al-hammadi`. */
export const storagePaths = {
    farisThobe: 'faris-thobe-portrait.png',
    quranReading: 'quran-reading.png',
    deadlift: 'deadlift.png',
    kettlebell: 'kettlebell.png',
    retreatDusk: 'retreat-at-dusk.jpg',
    retreatProgram: 'retreat.jpg',
    rowingOutdoor: 'rowing-outdoor.jpg',
    doorwayHorizon: 'doorway-horizon.jpg',
    midRepFocus: 'mid-rep-focus.jpg',
    characterBuilding: 'character_building.jpg',
    lifeSkills: 'Life_Skills.jpg',
    privateConsult: 'private-consult.avif',
};

const resolveAsset = (storagePath) => getStoragePublicUrl(storagePath);

const FARIS_THOBE = resolveAsset(storagePaths.farisThobe);
const QURAN_READING = resolveAsset(storagePaths.quranReading);
const DEADLIFT = resolveAsset(storagePaths.deadlift);
const KETTLEBELL = resolveAsset(storagePaths.kettlebell);
const RETREAT_NIGHT = resolveAsset(storagePaths.retreatDusk);
const RETREAT_PROGRAM = resolveAsset(storagePaths.retreatProgram);
const ROWING_OUTDOOR = resolveAsset(storagePaths.rowingOutdoor);
const DOORWAY_HORIZON = resolveAsset(storagePaths.doorwayHorizon);
const MID_REP_FOCUS = resolveAsset(storagePaths.midRepFocus);
const CHARACTER_BUILDING = resolveAsset(storagePaths.characterBuilding);
const LIFE_SKILLS = resolveAsset(storagePaths.lifeSkills);
const PRIVATE_CONSULT = resolveAsset(storagePaths.privateConsult);

export const criticalImageAssets = [
    FARIS_THOBE,
    QURAN_READING,
    DEADLIFT,
    KETTLEBELL,
    RETREAT_NIGHT,
    RETREAT_PROGRAM,
    ROWING_OUTDOOR,
    MID_REP_FOCUS,
    CHARACTER_BUILDING,
    LIFE_SKILLS,
].filter(Boolean);

/**
 * Map of PRD image labels / asset keys → image URL (or null for gradient-only).
 */
export const imageMap = {
    'Image 6 — Kettlebell squat': KETTLEBELL,
    'Image 7 — Barbell overhead': KETTLEBELL,
    'Image 8 — Mid-rep focus': MID_REP_FOCUS,
    'Image 9 — Deadlift starting position': DEADLIFT,
    'Image 13 — Rowing → outdoor': ROWING_OUTDOOR,
    'Image 13 — Retreat at dusk (sky)': RETREAT_NIGHT,
    'Image 13 — Retreat at dusk': RETREAT_PROGRAM,
    'Image 14 — Thobe portrait': FARIS_THOBE,
    'Image 14 — Faris Hammadi (thobe portrait)': FARIS_THOBE,
    'Image 15 — Quran reading': QURAN_READING,
    'Image 16 — Faris speaking at mic': FARIS_THOBE,
    'Image 16 — Speaking at mic': FARIS_THOBE,
    'Image 17 — Open doorway / horizon': DOORWAY_HORIZON,
    character_building: CHARACTER_BUILDING,
    Life_Skills: LIFE_SKILLS,
    private_consult: PRIVATE_CONSULT,
    retreat_program: RETREAT_PROGRAM,
};

/** Get an image URL for a given PRD label, or null if no real image is mapped. */
export const getImageForLabel = (label) => imageMap[label] ?? null;

export { isSupabaseStorageConfigured };
