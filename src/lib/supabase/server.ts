import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Server-side Supabase client with service role (bypasses RLS)
// Use only in API routes and server components
let supabaseAdmin: SupabaseClient;

if (supabaseUrl && supabaseServiceKey) {
    supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });
} else {
    // Create a mock client for build time when env vars are not available
    console.warn('Supabase credentials not found. Using mock client.');
    supabaseAdmin = {} as SupabaseClient;
}

export { supabaseAdmin };
