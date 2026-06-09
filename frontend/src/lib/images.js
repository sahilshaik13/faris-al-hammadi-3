// ------------------------------------------------------------------
// Image asset registry — PRD labels → local /public/images assets
// ------------------------------------------------------------------

/** Filenames in frontend/public/images/ (local SVG exports) */
export const imageFiles = {
    farisThobe: 'faris-thobe-portrait.svg',
    quranReading: 'quran-reading.svg',
    deadlift: 'deadlift.svg',
    kettlebell: 'kettlebell.svg',
    retreatDusk: 'retreat-at-dusk.svg',
    retreatProgram: 'retreat.svg',
    rowingOutdoor: 'retreat.svg',
    doorwayHorizon: 'doorway-horizon.svg',
    midRepFocus: 'mid-rep-focus.svg',
    characterBuilding: 'character-building.svg',
    lifeSkills: 'life-skills.svg',
    privateConsult: 'private-consult.svg',
};

const local = (file) => `${process.env.PUBLIC_URL || ''}/images/${file}`;

const FARIS_THOBE = local(imageFiles.farisThobe);
const QURAN_READING = local(imageFiles.quranReading);
const DEADLIFT = local(imageFiles.deadlift);
const KETTLEBELL = local(imageFiles.kettlebell);
const RETREAT_NIGHT = local(imageFiles.retreatDusk);
const RETREAT_PROGRAM = local(imageFiles.retreatProgram);
const ROWING_OUTDOOR = local(imageFiles.rowingOutdoor);
const DOORWAY_HORIZON = local(imageFiles.doorwayHorizon);
const MID_REP_FOCUS = local(imageFiles.midRepFocus);
const CHARACTER_BUILDING = local(imageFiles.characterBuilding);
const LIFE_SKILLS = local(imageFiles.lifeSkills);
const PRIVATE_CONSULT = local(imageFiles.privateConsult);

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
];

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
