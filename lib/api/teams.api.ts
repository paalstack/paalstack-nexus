import client from './client'
import type { Team, TeamMember } from '@/types'
import type {
  CreateTeamInput,
  UpdateTeamInput,
  InviteMemberInput,
  UpdateMemberRoleInput,
} from '@/lib/schemas/team.schema'

export const teamsApi = {
  list: () =>
    client.get<Team[]>('/teams').then((r) => r.data),

  get: (id: string) =>
    client.get<Team>(`/teams/${id}`).then((r) => r.data),

  create: (data: CreateTeamInput) =>
    client.post<Team>('/teams', data).then((r) => r.data),

  update: (id: string, data: UpdateTeamInput) =>
    client.patch<Team>(`/teams/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    client.delete(`/teams/${id}`).then((r) => r.data),
}

export const teamMembersApi = {
  list: (teamId: string) =>
    client
      .get<TeamMember[]>('/team-members', { params: { teamId } })
      .then((r) => r.data),

  invite: (data: InviteMemberInput) =>
    client.post<TeamMember>('/team-members', data).then((r) => r.data),

  updateRole: (id: string, data: UpdateMemberRoleInput) =>
    client.patch<TeamMember>(`/team-members/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    client.delete(`/team-members/${id}`).then((r) => r.data),
}
