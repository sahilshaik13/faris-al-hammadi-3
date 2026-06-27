import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

export const COURSE_THUMBNAILS_BUCKET = 'course-thumbnails';
const IMAGE_EXT = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

function loadEnv() {
    const envPath = join(root, '.env');
    try {
        return Object.fromEntries(
            readFileSync(envPath, 'utf8')
                .split('\n')
                .filter((line) => line && !line.startsWith('#'))
                .map((line) => {
                    const i = line.indexOf('=');
                    const key = line.slice(0, i);
                    let value = line.slice(i + 1).trim();
                    if (
                        (value.startsWith('"') && value.endsWith('"')) ||
                        (value.startsWith("'") && value.endsWith("'"))
                    ) {
                        value = value.slice(1, -1);
                    }
                    return [key, value];
                }),
        );
    } catch {
        return {};
    }
}

export function getSupabaseConfig() {
    const env = { ...loadEnv(), ...process.env };
    const url = env.REACT_APP_SUPABASE_URL || env.SUPABASE_URL;
    const key = env.SUPABASE_SERVICE_ROLE_KEY || env.REACT_APP_SUPABASE_ANON_KEY;
    return { url, key };
}

export function getCourseThumbnailPublicUrl(supabaseUrl, objectPath) {
    const path = objectPath.replace(/^\//, '');
    return `${supabaseUrl.replace(/\/$/, '')}/storage/v1/object/public/${COURSE_THUMBNAILS_BUCKET}/${path}`;
}

export async function listCourseThumbnailPaths(supabase, prefix = '') {
    const { data, error } = await supabase.storage
        .from(COURSE_THUMBNAILS_BUCKET)
        .list(prefix, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

    if (error) {
        throw new Error(prefix ? `${prefix}: ${error.message}` : error.message);
    }

    const paths = [];

    for (const item of data || []) {
        const path = prefix ? `${prefix}/${item.name}` : item.name;
        const isFolder = item.id == null && !IMAGE_EXT.test(item.name);

        if (isFolder) {
            paths.push(...(await listCourseThumbnailPaths(supabase, path)));
        } else if (IMAGE_EXT.test(item.name)) {
            paths.push(path);
        }
    }

    return paths;
}

export async function fetchCourseThumbnailPool() {
    const { url, key } = getSupabaseConfig();
    if (!url || !key) {
        throw new Error('Missing Supabase credentials');
    }

    const supabase = createClient(url, key);
    const paths = await listCourseThumbnailPaths(supabase);
    paths.sort((a, b) => a.localeCompare(b));

    return paths.map((path) => getCourseThumbnailPublicUrl(url, path));
}
