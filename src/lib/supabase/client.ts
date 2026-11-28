import { createBrowserClient } from "@supabase/ssr";

// Supabase connection used inside the browser (for example, file uploads).
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
