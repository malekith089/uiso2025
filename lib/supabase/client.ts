import { createBrowserClient } from "@supabase/ssr"

export function createClient() {

  console.log("Supabase URL di Browser:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
}
