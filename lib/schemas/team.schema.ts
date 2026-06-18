import { z } from 'zod'

export const teamRoleSchema = z.enum(['owner', 'admin', 'member'])

export const createTeamSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Team name must be at least 3 characters')
    .max(100, 'Team name must not exceed 100 characters'),
})

export const updateTeamSchema = createTeamSchema.partial()

export const inviteMemberSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['owner', 'admin', 'member']).default('member'),
  team_id: z.string().uuid('Invalid team ID'),
})

export const updateMemberRoleSchema = z.object({
  role: z.enum(['admin', 'member'], {
    message: 'Role must be admin or member',
  }),
})

export type CreateTeamInput = z.infer<typeof createTeamSchema>
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>
export type UpdateMemberRoleInput = z.infer<typeof updateMemberRoleSchema>
