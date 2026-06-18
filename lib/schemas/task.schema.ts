import { z } from 'zod'

export const taskStatusSchema = z.enum(['todo', 'in_progress', 'review', 'done'], {
  message: 'Invalid status',
})

export const taskPrioritySchema = z.enum(['low', 'medium', 'high', 'urgent'], {
  message: 'Invalid priority. Must be low, medium, high, or urgent',
})

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Task title is required')
    .max(200, 'Task title must not exceed 200 characters'),
  description: z.string().trim().max(2000, 'Description too long').optional(),
  status: taskStatusSchema.optional().default('todo'),
  priority: taskPrioritySchema.optional().default('medium'),
  due_date: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true
        return new Date(val) > new Date()
      },
      { message: 'Due date cannot be in the past' }
    ),
  tags: z.array(z.string()).optional().default([]),
  assignee_id: z.string().uuid().optional().nullable(),
  team_id: z.string().uuid().optional().nullable(),
})

export const updateTaskSchema = createTaskSchema.partial()

export type CreateTaskInput = z.input<typeof createTaskSchema>
export type CreateTaskOutput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.input<typeof updateTaskSchema>
