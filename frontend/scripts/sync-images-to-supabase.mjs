/**
 * Download missing scene assets and upload to Supabase (skips files already in bucket).
 * Run from frontend/: npm run sync:images
 */
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const imagesDir = path.join(root, 'public', 'images');

/** Already uploaded by user — never re-fetch unless file missing locally and not in bucket */
const EXISTING_IN_BUCKET = new Set([
    'faris-thobe-portrait.png',
    'quran-reading.png',
    'deadlift.png',
    'kettlebell.png',
]);

/** New assets to fetch (Unsplash → save → upload if not in bucket) */
const REMOTE_ASSETS = [
    {
        file: 'retreat-at-dusk.jpg',
        url: 'https://images.unsplash.com/photo-1772289838390-0512d71300c3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    },
    {
        file: 'rowing-outdoor.jpg',
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    },
    {
        file: 'doorway-horizon.jpg',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    },
    {
        file: 'mid-rep-focus.jpg',
        url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600',
    },
];

function loadEnvFile() {
    const envPath = path.join(root, '.env');
    if (!fs.existsSync(envPath)) return;
    const text = fs.readFileSync(envPath, 'utf8');
    for (const line of text.split('\n')) {
        const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*"?([^"\n]*)"?/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
}

loadEnvFile();

const url = process.env.REACT_APP_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = process.env.REACT_APP_SUPABASE_STORAGE_BUCKET || 'faris-al-hammadi';

if (!url || !serviceKey) {
    console.error('Missing REACT_APP_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env');
    process.exit(1);
}

if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

const supabase = createClient(url, serviceKey);

async function listBucketFiles() {
    const { data, error } = await supabase.storage.from(bucket).list('', { limit: 200 });
    if (error) {
        console.warn('Could not list bucket (will try upload anyway):', error.message);
        return new Set();
    }
    return new Set((data ?? []).map((o) => o.name));
}

async function downloadFile(file, sourceUrl) {
    const dest = path.join(imagesDir, file);
    if (fs.existsSync(dest)) {
        console.log(`• ${file} already on disk`);
        return dest;
    }
    console.log(`↓ Downloading ${file}…`);
    const res = await fetch(sourceUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    return dest;
}

function contentType(file) {
    if (file.endsWith('.png')) return 'image/png';
    if (file.endsWith('.webp')) return 'image/webp';
    return 'image/jpeg';
}

async function uploadFile(file, body) {
    const { error } = await supabase.storage.from(bucket).upload(file, body, {
        upsert: true,
        contentType: contentType(file),
    });
    if (error) throw new Error(error.message);
    console.log(`✓ ${file} → ${url}/storage/v1/object/public/${bucket}/${file}`);
}

const inBucket = await listBucketFiles();

console.log(`Bucket "${bucket}" — skipping: ${[...EXISTING_IN_BUCKET].join(', ')}`);
if (inBucket.size) console.log(`Already in bucket: ${[...inBucket].join(', ')}`);

for (const asset of REMOTE_ASSETS) {
    if (EXISTING_IN_BUCKET.has(asset.file)) continue;
    if (inBucket.has(asset.file)) {
        console.log(`○ ${asset.file} already in bucket — skip`);
        continue;
    }

    try {
        const filePath = await downloadFile(asset.file, asset.url);
        const body = fs.readFileSync(filePath);
        await uploadFile(asset.file, body);
        inBucket.add(asset.file);
    } catch (err) {
        console.error(`✗ ${asset.file}:`, err.message);
    }
}

// Upload any extra local files not yet in bucket (excluding known-existing set unless missing from bucket)
const localFiles = fs.readdirSync(imagesDir).filter((f) => !f.startsWith('.'));
for (const file of localFiles) {
    if (inBucket.has(file)) continue;
    try {
        const body = fs.readFileSync(path.join(imagesDir, file));
        await uploadFile(file, body);
    } catch (err) {
        console.error(`✗ ${file}:`, err.message);
    }
}

console.log('Sync complete.');
