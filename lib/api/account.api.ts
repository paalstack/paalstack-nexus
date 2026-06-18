import client from './client'
import type { Profile } from '@/types'
import type { UpdateProfileInput } from '@/lib/schemas/account.schema'

export const accountApi = {
  getProfile: () =>
    client.get<Profile>('/account').then((r) => r.data),

  updateProfile: (data: UpdateProfileInput) =>
    client.patch<{success: boolean}>('/account', data).then((r) => r.data),

  deleteAccount: () =>
    client.delete('/account').then((r) => r.data),
}
