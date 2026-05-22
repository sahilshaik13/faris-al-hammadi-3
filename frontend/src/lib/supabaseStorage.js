import { createClient } from '@supabase/supabase-js';

/** Public asset bucket for site photography */
export const STORAGE_BUCKET =
    process.env.REACT_APP_SUPABASE_STORAGE_BUCKET || 'faris-al-hammadi';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const isSupabaseStorageConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/**
 * Public URL for a file in the faris-al-hammadi bucket.
 * Bucket must be public (or use signed URLs later).
 */
export function getStoragePublicUrl(objectPath) {
    if (!isSupabaseStorageConfigured) return null;
    const path = objectPath.replace(/^\//, '');
    return `${supabaseUrl}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
}

/** Supabase client — for future uploads / listings (browser-safe anon key only). */
export const supabase = isSupabaseStorageConfigured
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
