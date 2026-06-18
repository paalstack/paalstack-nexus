'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/lib/stores/useAuthStore'
import type { Profile } from '@/types'

export function useUser() {
  const { user, loading, setUser, setLoading } = useAuthStore()

  useEffect(() => {
    const supabase = createClient()

    async function fetchUser() {
      setLoading(true)
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (authUser) {
        await supabase.from('profiles').upsert(
          {
            id: authUser.id,
            email: authUser.email ?? null,
            full_name: (authUser.user_metadata?.full_name as string | undefined) ?? null,
            avatar_url: (authUser.user_metadata?.avatar_url as string | undefined) ?? null,
          },
          { onConflict: 'id' }
        )

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single()
        setUser(profile as Profile | null)
      } else {
        setUser(null)
      }
      setLoading(false)
    }

    void fetchUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) setUser(null)
    })

    return () => subscription.unsubscribe()
  }, [setUser, setLoading])

  return { user, loading }
}
