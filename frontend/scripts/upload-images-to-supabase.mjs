/**
 * Upload public/images/* to Supabase bucket faris-al-hammadi.
 * Run from frontend/: node scripts/upload-images-to-supabase.mjs
 *
 * Requires in .env (not committed):
 *   REACT_APP_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 *   REACT_APP_SUPABASE_STORAGE_BUCKET (optional)
 */
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const imagesDir = path.join(root, 'public', 'images');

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

if (!fs.existsSync(imagesDir)) {
    console.error('No public/images folder found.');
    process.exit(1);
}

const supabase = createClient(url, serviceKey);
const files = fs.readdirSync(imagesDir).filter((f) => !f.startsWith('.'));

const extra = ['retreat-at-dusk.jpg'];
for (const name of extra) {
    if (!files.includes(name)) {
        console.warn(`Optional asset missing locally: ${name} — add to public/images before upload`);
    }
}

console.log(`Uploading to bucket "${bucket}"…`);

for (const file of files) {
    const filePath = path.join(imagesDir, file);
    const body = fs.readFileSync(filePath);
    const contentType = file.endsWith('.svg')
        ? 'image/svg+xml'
        : file.endsWith('.png')
          ? 'image/png'
          : file.endsWith('.webp')
            ? 'image/webp'
            : file.endsWith('.avif')
              ? 'image/avif'
              : 'image/jpeg';

    const { error } = await supabase.storage.from(bucket).upload(file, body, {
        upsert: true,
        contentType,
    });

    if (error) {
        console.error(`✗ ${file}:`, error.message);
    } else {
        const publicUrl = `${url}/storage/v1/object/public/${bucket}/${file}`;
        console.log(`✓ ${file} → ${publicUrl}`);
    }
}

console.log('Done. Ensure the bucket is public in Supabase → Storage → Policies.');
