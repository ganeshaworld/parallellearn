import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicKey, isSupabaseConfigured } from "@/lib/utils";

export function createClient() {
  const key = getSupabasePublicKey();
  if (!isSupabaseConfigured() || !key) {
    throw new Error("Supabase environment variables are not configured.");
  }

  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!.trim(), key);
}
