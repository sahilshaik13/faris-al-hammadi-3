// ------------------------------------------------------------------
// Image asset registry — PRD labels → bucket or local /public/images assets
// ------------------------------------------------------------------

import { getCourseThumbnailForImageLabel } from '@/lib/course-thumbnails';
import staticThumbnailPool from './course-thumbnails-pool.snapshot.json';

/** Filenames in frontend/public/images/ (local SVG exports) */
export const imageFiles = {
    farisThobe: 'faris-thobe-portrait.svg',
    quranReading: 'quran-reading.svg',
    deadlift: 'deadlift.svg',
    kettlebell: 'kettlebell.svg',
    retreatDusk: 'retreat-at-dusk.svg',
    retreatClass: 'retreat.svg',
    rowingOutdoor: 'retreat.svg',
    doorwayHorizon: 'doorway-horizon.svg',
    midRepFocus: 'mid-rep-focus.svg',
    characterBuilding: 'character-building.svg',
    lifeSkills: 'life-skills.svg',
    privateConsult: 'private-consult.svg',
    retreatArchery: 'retreat/Archery.svg',
    retreatCamping: 'retreat/Camping.svg',
    retreatGym: 'retreat/Gyming.svg',
    retreatHorse: 'retreat/Horse.svg',
};

const local = (file) => `${process.env.PUBLIC_URL || ''}/images/${file}`;

const bucket = (key) => staticThumbnailPool[key] ?? null;

const FARIS_THOBE = local(imageFiles.farisThobe);
const QURAN_READING = local(imageFiles.quranReading);
const DEADLIFT = local(imageFiles.deadlift);
const KETTLEBELL = local(imageFiles.kettlebell);
const RETREAT_NIGHT = local(imageFiles.retreatDusk);
const RETREAT_CLASS = local(imageFiles.retreatClass);
const ROWING_OUTDOOR = local(imageFiles.rowingOutdoor);
const DOORWAY_HORIZON = local(imageFiles.doorwayHorizon);
const MID_REP_FOCUS = local(imageFiles.midRepFocus);
const CHARACTER_BUILDING = bucket('character-building');
const LIFE_SKILLS = bucket('life-skills');
const PRIVATE_CONSULT = bucket('private-consult');
const RETREAT_ARCHERY = local(imageFiles.retreatArchery);
const RETREAT_CAMPING = local(imageFiles.retreatCamping);
const RETREAT_GYM = local(imageFiles.retreatGym);
const RETREAT_HORSE = local(imageFiles.retreatHorse);
const CARD_LOGO_1 = local('card/1.svg');
const CARD_LOGO_2 = local('card/2.svg');
const CARD_LOGO_3 = local('card/3.svg');

export const criticalImageAssets = [
    FARIS_THOBE,
    QURAN_READING,
    DEADLIFT,
    KETTLEBELL,
    RETREAT_NIGHT,
    RETREAT_CLASS,
    ROWING_OUTDOOR,
    MID_REP_FOCUS,
    CHARACTER_BUILDING,
    LIFE_SKILLS,
    PRIVATE_CONSULT,
    CARD_LOGO_1,
    CARD_LOGO_2,
    CARD_LOGO_3,
    RETREAT_CAMPING,
    RETREAT_ARCHERY,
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
    'Image 13 — Retreat at dusk': RETREAT_CLASS,
    'Image 14 — Thobe portrait': FARIS_THOBE,
    'Image 14 — Faris Hammadi (thobe portrait)': FARIS_THOBE,
    'Image 15 — Quran reading': QURAN_READING,
    'Image 16 — Faris speaking at mic': FARIS_THOBE,
    'Image 16 — Speaking at mic': FARIS_THOBE,
    'Image 17 — Open doorway / horizon': DOORWAY_HORIZON,
    character_building: CHARACTER_BUILDING,
    Life_Skills: LIFE_SKILLS,
    private_consult: PRIVATE_CONSULT,
    retreat_class: RETREAT_CLASS,
    retreat_archery: RETREAT_ARCHERY,
    retreat_camping: RETREAT_CAMPING,
    retreat_gym: RETREAT_GYM,
    retreat_horse: RETREAT_HORSE,
};

/** Get an image URL for a given PRD label, or null if no real image is mapped. */
export const getImageForLabel = (label) => {
    const fromBucket = getCourseThumbnailForImageLabel(label);
    if (fromBucket) return fromBucket;
    return imageMap[label] ?? null;
};

/** Square course logos for hero carousel cards (/public/images/card/). */
export function getHeroCardLogoSrc(item) {
    if (item?.cardLogo) {
        const path = item.cardLogo.startsWith('/') ? item.cardLogo : `/images/${item.cardLogo}`;
        return `${process.env.PUBLIC_URL || ''}${path}`;
    }
    if (item?.id != null) {
        return `${process.env.PUBLIC_URL || ''}/images/card/${item.id}.svg`;
    }
    return null;
}
