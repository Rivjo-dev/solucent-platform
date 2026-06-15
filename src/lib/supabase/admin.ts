import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Klien Supabase service-role untuk API route (server only).
    Null bila env belum diisi → app tetap jalan (mode demo/env fallback). */
export function getAdminDb(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
