/**
 * Rename numbered SVG exports (1.svg … 11.svg) to canonical filenames.
 * Run from frontend/: node scripts/rename-local-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, '..', 'public', 'images');

/** Numbered export → canonical filename (kebab-case .svg) */
const RENAME_MAP = {
    '1.svg': 'quran-reading.svg',
    '2.svg': 'character-building.svg',
    '3.svg': 'deadlift.svg',
    '4.svg': 'doorway-horizon.svg',
    '5.svg': 'faris-thobe-portrait.svg',
    '6.svg': 'kettlebell.svg',
    '7.svg': 'life-skills.svg',
    '8.svg': 'private-consult.svg',
    '9.svg': 'mid-rep-focus.svg',
    '10.svg': 'retreat-at-dusk.svg',
    '11.svg': 'retreat.svg',
};

for (const [from, to] of Object.entries(RENAME_MAP)) {
    const src = path.join(imagesDir, from);
    const dest = path.join(imagesDir, to);
    if (!fs.existsSync(src)) {
        console.warn(`skip (missing): ${from}`);
        continue;
    }
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
    fs.renameSync(src, dest);
    console.log(`✓ ${from} → ${to}`);
}

console.log('\nDone. rowing-outdoor shares retreat.svg in images.js (no separate rowing asset).');
