const { readFileSync, existsSync } = require('fs');
const { join } = require('path');
const { createClient } = require('@supabase/supabase-js');

const COURSE_THUMBNAILS_BUCKET = 'course-thumbnails';
const IMAGE_EXT = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

function loadEnvFile() {
    const envPath = join(__dirname, '..', '.env');
    if (!existsSync(envPath)) return {};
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

function getSupabaseConfig() {
    const env = { ...loadEnvFile(), ...process.env };
    const url = env.SUPABASE_URL || env.REACT_APP_SUPABASE_URL;
    const key =
        env.SUPABASE_SERVICE_ROLE_KEY ||
        env.SUPABASE_SERVICE_KEY ||
        env.REACT_APP_SUPABASE_ANON_KEY;
    return { url, key };
}

function getCourseThumbnailPublicUrl(supabaseUrl, objectPath) {
    const path = objectPath.replace(/^\//, '');
    return `${supabaseUrl.replace(/\/$/, '')}/storage/v1/object/public/${COURSE_THUMBNAILS_BUCKET}/${path}`;
}

async function listCourseThumbnailPaths(supabase, prefix = '') {
    const { data, error } = await supabase.storage
        .from(COURSE_THUMBNAILS_BUCKET)
        .list(prefix, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

    if (error) {
        throw new Error(prefix ? `${prefix}: ${error.message}` : error.message);
    }

    const paths = [];
    const folders = [];
    const files = [];

    for (const item of data || []) {
        const isFolder = item.id == null && !IMAGE_EXT.test(item.name);
        if (isFolder) folders.push(item);
        else if (IMAGE_EXT.test(item.name)) files.push(item);
    }

    for (const item of files) {
        paths.push(prefix ? `${prefix}/${item.name}` : item.name);
    }

    folders.sort((a, b) => a.name.localeCompare(b.name));
    const foldersToScan = prefix === '' ? folders.slice(1) : folders;

    for (const item of foldersToScan) {
        const path = prefix ? `${prefix}/${item.name}` : item.name;
        paths.push(...(await listCourseThumbnailPaths(supabase, path)));
    }

    return paths;
}

async function fetchCourseThumbnailPool() {
    const { url, key } = getSupabaseConfig();
    if (!url || !key) {
        throw new Error('Missing Supabase credentials');
    }

    const supabase = createClient(url, key);
    const paths = await listCourseThumbnailPaths(supabase);
    paths.sort((a, b) => a.localeCompare(b));

    return paths.map((path) => getCourseThumbnailPublicUrl(url, path));
}

module.exports = {
    COURSE_THUMBNAILS_BUCKET,
    getSupabaseConfig,
    fetchCourseThumbnailPool,
};
