const COURSE_THUMBNAILS_BUCKET = 'course-thumbnails';
const COURSES_FOLDER = 'courses';
const IMAGE_EXT = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

function loadEnvFile() {
    const { readFileSync, existsSync } = require('fs');
    const { join } = require('path');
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

function basenameFromFilename(name) {
    return name.replace(/\.[^.]+$/i, '').toLowerCase();
}

/** @returns {Promise<Record<string, string>>} basename → public URL */
async function fetchCourseThumbnailPool() {
    const { url, key } = getSupabaseConfig();
    if (!url || !key) {
        throw new Error('Missing Supabase credentials');
    }

    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(url, key);

    const { data, error } = await supabase.storage
        .from(COURSE_THUMBNAILS_BUCKET)
        .list(COURSES_FOLDER, { limit: 100, sortBy: { column: 'name', order: 'asc' } });

    if (error) {
        throw new Error(error.message);
    }

    const map = {};
    for (const item of data || []) {
        if (!IMAGE_EXT.test(item.name)) continue;
        const keyName = basenameFromFilename(item.name);
        map[keyName] = getCourseThumbnailPublicUrl(url, `${COURSES_FOLDER}/${item.name}`);
    }

    return map;
}

module.exports = {
    COURSE_THUMBNAILS_BUCKET,
    COURSES_FOLDER,
    getSupabaseConfig,
    fetchCourseThumbnailPool,
};
