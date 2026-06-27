/**
 * Pre-build: fetch courses from LMS and write static CDN snapshot.
 * Runs before `craco build` so /courses.json is always available instantly.
 */
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const DEFAULT_LMS_API = 'https://lms-al-qudwah.vercel.app/api/v1';
const FETCH_TIMEOUT_MS = 15000;

function getLmsApiBase() {
    return (process.env.LMS_API_URL || DEFAULT_LMS_API).replace(/\/$/, '');
}

function pickWebsiteCourses(published) {
    if (!Array.isArray(published)) return [];
    const flagged = published.filter((c) => c && c.show_on_website);
    const source = flagged.length > 0 ? flagged : published;
    return source.map((c) => ({
        id: c.id,
        title: c.title,
        thumbnail_url: c.thumbnail_url ?? null,
    }));
}

async function fetchWithTimeout(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, {
            headers: { Accept: 'application/json' },
            signal: controller.signal,
        });
    } finally {
        clearTimeout(timer);
    }
}

async function fetchCoursesFromLms() {
    const base = getLmsApiBase();

    try {
        const res = await fetchWithTimeout(`${base}/courses/public/website`, FETCH_TIMEOUT_MS);
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) return data;
        }
    } catch (_) {
        /* fall through */
    }

    const res = await fetchWithTimeout(`${base}/courses/public`, FETCH_TIMEOUT_MS);
    if (!res.ok) throw new Error(`LMS error ${res.status}`);
    return pickWebsiteCourses(await res.json());
}

function readExistingSnapshot() {
    const paths = [
        join(root, 'public', 'courses.json'),
        join(root, 'api', 'courses-snapshot.json'),
    ];
    for (const p of paths) {
        if (!existsSync(p)) continue;
        try {
            const data = JSON.parse(readFileSync(p, 'utf8'));
            if (Array.isArray(data) && data.length > 0) return data;
        } catch (_) {
            /* ignore */
        }
    }
    return [];
}

async function main() {
    let courses;
    let source = 'lms';

    try {
        courses = await fetchCoursesFromLms();
        console.log(`[fetch-courses] Fetched ${courses.length} course(s) from LMS`);
    } catch (err) {
        courses = readExistingSnapshot();
        source = 'snapshot';
        console.warn(
            `[fetch-courses] LMS unavailable (${err.message}), using existing snapshot (${courses.length} courses)`,
        );
    }

    const payload = JSON.stringify(courses, null, 2);
    writeFileSync(join(root, 'public', 'courses.json'), payload);
    writeFileSync(join(root, 'api', 'courses-snapshot.json'), payload);
    console.log(`[fetch-courses] Wrote courses.json (${source})`);
}

main().catch((err) => {
    console.error('[fetch-courses] Fatal:', err.message);
    process.exit(1);
});
