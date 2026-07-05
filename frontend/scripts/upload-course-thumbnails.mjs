/**
 * Upload course thumbnail PNGs to Supabase course-thumbnails/courses/.
 * Run from frontend/: node scripts/upload-course-thumbnails.mjs [sourceDir]
 *
 * Expects: character-building.png, life-skills.png, private-consult.png
 * Requires in .env: REACT_APP_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.join(__dirname, '..');
const repoRoot = path.join(frontendRoot, '..', '..');

const BUCKET = 'course-thumbnails';
const FOLDER = 'courses';
const FILES = [
    'character-building.png',
    'life-skills.png',
    'private-consult.png',
    'control-diet.png',
    'contrl-phone.png',
];

function loadEnvFile() {
    const envPath = path.join(frontendRoot, '.env');
    if (!fs.existsSync(envPath)) return;
    const text = fs.readFileSync(envPath, 'utf8');
    for (const line of text.split('\n')) {
        const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*"?([^"\n]*)"?/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
}

loadEnvFile();

const url = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sourceDir = path.resolve(process.argv[2] || repoRoot);

if (!url || !serviceKey) {
    console.error('Missing REACT_APP_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env');
    process.exit(1);
}

const supabase = createClient(url, serviceKey);

console.log(`Uploading to ${BUCKET}/${FOLDER}/ from ${sourceDir}…`);

for (const file of FILES) {
    const localPath = path.join(sourceDir, file);
    if (!fs.existsSync(localPath)) {
        console.error(`✗ Missing file: ${localPath}`);
        process.exit(1);
    }

    const objectPath = `${FOLDER}/${file}`;
    const body = fs.readFileSync(localPath);

    const { error } = await supabase.storage.from(BUCKET).upload(objectPath, body, {
        upsert: true,
        contentType: 'image/png',
    });

    if (error) {
        console.error(`✗ ${objectPath}:`, error.message);
        process.exit(1);
    }

    console.log(`✓ ${objectPath} → ${url}/storage/v1/object/public/${BUCKET}/${objectPath}`);
}

console.log('Done.');
