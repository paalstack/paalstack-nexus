import { z } from 'zod'

export const workflowNodeSchema = z.object({
  id: z.string(),
  type: z.string(),
  position: z.object({ x: z.number(), y: z.number() }),
  data: z.record(z.string(), z.unknown()),
})

export const workflowEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  animated: z.boolean().optional(),
})

export const createWorkflowSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Workflow name is required')
    .max(100, 'Workflow name must not exceed 100 characters'),
  description: z.string().trim().max(500).optional(),
  nodes: z.array(workflowNodeSchema).optional().default([]),
  edges: z.array(workflowEdgeSchema).optional().default([]),
  team_id: z.string().uuid().optional().nullable(),
  is_active: z.boolean().optional().default(false),
})

export const updateWorkflowSchema = createWorkflowSchema.partial()

export type CreateWorkflowInput = z.input<typeof createWorkflowSchema>
export type UpdateWorkflowInput = z.input<typeof updateWorkflowSchema>
