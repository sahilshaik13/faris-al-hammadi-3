/**
 * Daily Supabase keep-alive (Vercel Cron).
 * Wakes the project so the free-tier instance does not pause from inactivity.
 *
 * Required Vercel env (server-side only — do not prefix with REACT_APP_):
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CRON_SECRET
 * Optional: SUPABASE_STORAGE_BUCKET (default faris-al-hammadi)
 *
 * Run supabase/keepalive.sql once in the Supabase SQL Editor for the DB ping.
 */
const { createClient } = require('@supabase/supabase-js');

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'faris-al-hammadi';

function getSupabaseConfig() {
    const url = process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    return { url, serviceKey };
}

function isAuthorized(req) {
    const secret = process.env.CRON_SECRET;
    if (!secret) return true;
    const header = req.headers.authorization || '';
    return header === `Bearer ${secret}`;
}

module.exports = async function handler(req, res) {
    if (req.method !== 'GET' && req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    if (!isAuthorized(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const { url, serviceKey } = getSupabaseConfig();
    if (!url || !serviceKey) {
        return res.status(500).json({
            error: 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY',
        });
    }

    const supabase = createClient(url, serviceKey);
    const results = { database: null, storage: null, auth: null };

    const { data: row, error: dbError } = await supabase
        .from('_keepalive')
        .upsert({ id: 1, pinged_at: new Date().toISOString() }, { onConflict: 'id' })
        .select('pinged_at')
        .single();

    if (dbError) {
        results.database = {
            ok: false,
            message: dbError.message,
            hint: 'Run frontend/supabase/keepalive.sql in the Supabase SQL Editor',
        };
    } else {
        results.database = { ok: true, pinged_at: row?.pinged_at };
    }

    const { error: storageError } = await supabase.storage.from(BUCKET).list('', {
        limit: 1,
    });
    results.storage = storageError
        ? { ok: false, message: storageError.message }
        : { ok: true };

    try {
        const healthRes = await fetch(`${url}/auth/v1/health`);
        results.auth = { ok: healthRes.ok, status: healthRes.status };
    } catch (err) {
        results.auth = { ok: false, message: err.message };
    }

    const ok =
        results.database?.ok || results.storage?.ok || results.auth?.ok;

    return res.status(ok ? 200 : 503).json({
        ok,
        at: new Date().toISOString(),
        results,
    });
};
