'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { accountApi } from '@/lib/api/account.api'
import { accountKeys, accountQueries } from '@/lib/api/query-keys'
import { useAuthStore } from '@/lib/stores/useAuthStore'
import { createClient } from '@/lib/supabase/client'
import { toasts } from '@/lib/utils/toast'
import type { UpdateProfileInput } from '@/lib/schemas/account.schema'

export function useProfile() {
  return useQuery(accountQueries.profile())
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)

  return useMutation({
    mutationKey: ['update-profile'],
    mutationFn: (data: UpdateProfileInput) => accountApi.updateProfile(data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: accountKeys.profile() })
      toasts.updated('Profile')
    },
    onError: (err) => toasts.error('update', 'profile', err.message),
  })
}

export function useDeleteAccount() {
  const router = useRouter()

  return useMutation({
    mutationKey: ['delete-account'],
    mutationFn: accountApi.deleteAccount,
    onSuccess: async () => {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push('/auth/login')
    },
    onError: (err) => toasts.error('delete', 'account', err.message),
  })
}
