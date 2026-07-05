import { createRequire } from 'module';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { fetchCourseThumbnailPool } = require('../api/supabase-thumbnails.js');

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

function readExistingPool() {
    const paths = [
        join(root, 'public', 'course-thumbnails-pool.json'),
        join(root, 'api', 'course-thumbnails-snapshot.json'),
    ];
    for (const p of paths) {
        if (!existsSync(p)) continue;
        try {
            const data = JSON.parse(readFileSync(p, 'utf8'));
            if (data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length > 0) {
                return data;
            }
        } catch {
            /* ignore */
        }
    }
    return {};
}

async function main() {
    let pool;
    let source = 'supabase';

    try {
        pool = await fetchCourseThumbnailPool();
        console.log(
            `[fetch-thumbnail-pool] Found ${Object.keys(pool).length} image(s) in course-thumbnails/courses`,
        );
    } catch (err) {
        pool = readExistingPool();
        source = 'snapshot';
        console.warn(
            `[fetch-thumbnail-pool] Supabase unavailable (${err.message}), using existing pool (${Object.keys(pool).length} images)`,
        );
    }

    const payload = JSON.stringify(pool, null, 2);
    const outputs = [
        join(root, 'public', 'course-thumbnails-pool.json'),
        join(root, 'api', 'course-thumbnails-snapshot.json'),
        join(root, 'src', 'lib', 'course-thumbnails-pool.snapshot.json'),
    ];
    for (const out of outputs) {
        writeFileSync(out, payload);
    }
    console.log(`[fetch-thumbnail-pool] Wrote course-thumbnails-pool.json (${source})`);
}

main().catch((err) => {
    console.error('[fetch-thumbnail-pool] Fatal:', err.message);
    process.exit(1);
});
