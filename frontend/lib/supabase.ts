import { createClient } from '@supabase/supabase-js'

// Reads the public rows only. The key is meant to be public: what it may reach
// is decided by the policies in supabase/lock_down.sql, not by keeping it secret.
//
// The fallback lets the site keep running until the publishable key is set in
// Vercel. It can go once the legacy keys are deactivated in Supabase.
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
