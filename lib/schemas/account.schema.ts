import { z } from 'zod'

export const updateProfileSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must not exceed 100 characters'),
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
