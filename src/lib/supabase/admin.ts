import { createClient } from "@supabase/supabase-js";

// Server-side supabase admin client using the Service Role key.
// Keep this file server-only (do NOT import from client code).
export function createAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL in environment");
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}
