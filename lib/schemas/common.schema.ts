import { z } from 'zod'

export const uuidSchema = z.string().uuid('Invalid ID format')

export const isoDateSchema = z
  .string()
  .datetime({ message: 'Invalid date format' })
  .optional()

export const futureDateSchema = z
  .string()
  .optional()
  .refine(
    (val) => {
      if (!val) return true
      return new Date(val) > new Date()
    },
    { message: 'Due date cannot be in the past' }
  )

export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
})

export const tagsSchema = z
  .array(z.string().trim().min(1).max(50))
  .max(10, 'Maximum 10 tags allowed')
  .optional()
  .default([])
