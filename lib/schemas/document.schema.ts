import { z } from 'zod'

export const createDocumentSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Document title is required')
    .max(200, 'Title must not exceed 200 characters')
    .default('Untitled Document'),
  content: z.record(z.string(), z.unknown()).optional().nullable(),
  tags: z.array(z.string()).optional().default([]),
  team_id: z.string().uuid().optional().nullable(),
  is_public: z.boolean().optional().default(false),
})

export const updateDocumentSchema = createDocumentSchema.partial()

export type CreateDocumentInput = z.input<typeof createDocumentSchema>
export type UpdateDocumentInput = z.input<typeof updateDocumentSchema>
