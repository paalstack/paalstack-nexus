'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { teamsApi, teamMembersApi } from '@/lib/api/teams.api'
import { teamKeys, teamQueries } from '@/lib/api/query-keys'
import { toasts } from '@/lib/utils/toast'
import type { CreateTeamInput, UpdateTeamInput, InviteMemberInput, UpdateMemberRoleInput } from '@/lib/schemas/team.schema'

export function useTeams() {
  const queryClient = useQueryClient()

  const { data: teams = [], isLoading, error } = useQuery(teamQueries.list())

  const createTeamMutation = useMutation({
    mutationKey: ['create-team'],
    mutationFn: (data: CreateTeamInput) => teamsApi.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.lists() })
      toasts.created('Team')
    },
    onError: () => toasts.error('create', 'team'),
  })

  const updateTeamMutation = useMutation({
    mutationKey: ['update-team'],
    mutationFn: ({ id, data }: { id: string; data: UpdateTeamInput }) =>
      teamsApi.update(id, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.lists() })
      toasts.updated('Team')
    },
    onError: () => toasts.error('update', 'team'),
  })

  const deleteTeamMutation = useMutation({
    mutationKey: ['delete-team'],
    mutationFn: (id: string) => teamsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.lists() })
      toasts.deleted('Team')
    },
    onError: () => toasts.error('delete', 'team'),
  })

  return {
    teams,
    isLoading,
    error,
    createTeam:   createTeamMutation.mutateAsync,
    isCreating:   createTeamMutation.isPending,
    updateTeam:   updateTeamMutation.mutateAsync,
    isUpdating:   updateTeamMutation.isPending,
    deleteTeam:   deleteTeamMutation.mutateAsync,
    isDeleting:   deleteTeamMutation.isPending,
  }
}

export function useTeamMembers(teamId: string) {
  const queryClient = useQueryClient()

  const { data: members = [], isLoading, error, refetch } = useQuery({
    ...teamQueries.members(teamId),
    enabled: !!teamId,
  })

  const inviteMemberMutation = useMutation({
    mutationKey: ['invite-member'],
    mutationFn: (data: InviteMemberInput) => teamMembersApi.invite(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.members(teamId) })
      toasts.created('Invitation')
    },
    onError: (error) => toasts.error('send', 'invitation', error.message),
  })

  const updateRoleMutation = useMutation({
    mutationKey: ['update-member-role'],
    mutationFn: ({ id, data }: { id: string; data: UpdateMemberRoleInput }) =>
      teamMembersApi.updateRole(id, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.members(teamId) })
      toasts.updated('Member role')
    },
    onError: () => toasts.error('update', 'member role'),
  })

  const removeMemberMutation = useMutation({
    mutationKey: ['remove-member'],
    mutationFn: (id: string) => teamMembersApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.members(teamId) })
      toasts.deleted('Member')
    },
    onError: () => toasts.error('remove', 'member'),
  })

  return {
    members,
    isLoading,
    error,
    refetch,
    inviteMember:  inviteMemberMutation.mutateAsync,
    isInviting:    inviteMemberMutation.isPending,
    updateRole:    updateRoleMutation.mutateAsync,
    isUpdatingRole: updateRoleMutation.isPending,
    removeMember:  removeMemberMutation.mutateAsync,
    isRemoving:    removeMemberMutation.isPending,
  }
}

export function useDeleteTeam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['delete-team'],
    mutationFn: (id: string) => teamsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teamKeys.lists() })
      toasts.deleted('Team')
    },
    onError: () => toasts.error('delete', 'team'),
  })
}
