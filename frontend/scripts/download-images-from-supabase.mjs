/**
 * Download every file from the Supabase storage bucket into public/images/.
 * Run from frontend/: npm run download:images
 */
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const imagesDir = path.join(root, 'public', 'images');

/** Fallback if bucket list fails — must match images.js storagePaths */
const KNOWN_FILES = [
    'faris-thobe-portrait.svg',
    'quran-reading.svg',
    'deadlift.svg',
    'kettlebell.svg',
    'retreat-at-dusk.svg',
    'retreat.svg',
    'doorway-horizon.svg',
    'mid-rep-focus.svg',
    'character-building.svg',
    'life-skills.svg',
    'private-consult.svg',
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
const anonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const bucket = process.env.REACT_APP_SUPABASE_STORAGE_BUCKET || 'faris-al-hammadi';

if (!url) {
    console.error('Missing REACT_APP_SUPABASE_URL in .env');
    process.exit(1);
}

if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

const supabase = serviceKey
    ? createClient(url, serviceKey)
    : anonKey
      ? createClient(url, anonKey)
      : null;

async function listBucketFiles() {
    if (!supabase) return [...KNOWN_FILES];
    const { data, error } = await supabase.storage.from(bucket).list('', { limit: 200 });
    if (error) {
        console.warn('Bucket list failed, using known file list:', error.message);
        return [...KNOWN_FILES];
    }
    const names = (data ?? [])
        .map((o) => o.name)
        .filter((n) => n && !n.startsWith('.'));
    return names.length ? names : [...KNOWN_FILES];
}

function publicUrl(file) {
    return `${url}/storage/v1/object/public/${bucket}/${file}`;
}

async function downloadFile(file) {
    const dest = path.join(imagesDir, file);

    if (supabase) {
        const { data, error } = await supabase.storage.from(bucket).download(file);
        if (!error && data) {
            const buf = Buffer.from(await data.arrayBuffer());
            fs.writeFileSync(dest, buf);
            return { file, bytes: buf.length, method: 'supabase' };
        }
        if (error) console.warn(`  supabase.download failed for ${file}: ${error.message}`);
    }

    const res = await fetch(publicUrl(file));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    return { file, bytes: buf.length, method: 'public-url' };
}

console.log(`Downloading from bucket "${bucket}" → ${imagesDir}\n`);

const files = await listBucketFiles();
let ok = 0;
let fail = 0;

for (const file of files) {
    try {
        const result = await downloadFile(file);
        const kb = (result.bytes / 1024).toFixed(1);
        console.log(`✓ ${file} (${kb} KB, ${result.method})`);
        ok += 1;
    } catch (err) {
        console.error(`✗ ${file}: ${err.message}`);
        fail += 1;
    }
}

console.log(`\nDone: ${ok} saved, ${fail} failed → public/images/`);

if (fail > 0) process.exit(1);
