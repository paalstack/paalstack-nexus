import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>

/** Ensure profiles row exists for auth user (FK target for user_id / owner_id). */
export async function ensureProfile(supabase: SupabaseServerClient, user: User) {
  const { error } = await supabase.from('profiles').upsert(
    {
      id: user.id,
      email: user.email ?? null,
      full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
      avatar_url: (user.user_metadata?.avatar_url as string | undefined) ?? null,
    },
    { onConflict: 'id' }
  )

  return error
}

export async function requireAuth() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { supabase, user: null as null, error: 'Unauthorized' as const }
  }

  const profileError = await ensureProfile(supabase, user)
  if (profileError) {
    return { supabase, user: null as null, error: profileError.message }
  }

  return { supabase, user, error: null as null }
}
