import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** Server client (App Router). null bila Supabase belum dikonfigurasi. */
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const cookieStore = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list: { name: string; value: string; options?: Record<string, unknown> }[]) => {
        try { list.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch { /* Server Component */ }
      },
    },
  });
}
