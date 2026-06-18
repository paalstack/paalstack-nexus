import { queryOptions } from '@tanstack/react-query'
import { tasksApi } from './tasks.api'
import { documentsApi } from './documents.api'
import { workflowsApi } from './workflows.api'
import { teamsApi, teamMembersApi } from './teams.api'
import { accountApi } from './account.api'

// ── Account Keys ────────────────────────────────────────────────────────
export const accountKeys = {
  all:     ['account']              as const,
  profile: () => [...accountKeys.all, 'profile'] as const,
}

export const accountQueries = {
  profile: () =>
    queryOptions({
      queryKey: accountKeys.profile(),
      queryFn:  accountApi.getProfile,
      staleTime: 5 * 60 * 1000,
    }),
}

// ── Task Keys ──────────────────────────────────────────────────────────
export const taskKeys = {
  all:     ['tasks']                               as const,
  lists:   () => [...taskKeys.all, 'list']         as const,
  list:    () => [...taskKeys.lists()]             as const,
  details: () => [...taskKeys.all, 'detail']       as const,
  detail:  (id: string) => [...taskKeys.details(), id] as const,
}

export const taskQueries = {
  list: () =>
    queryOptions({
      queryKey: taskKeys.list(),
      queryFn:  tasksApi.list,
      staleTime: 2 * 60 * 1000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: taskKeys.detail(id),
      queryFn:  () => tasksApi.get(id),
      staleTime: 2 * 60 * 1000,
    }),
}

// ── Document Keys ──────────────────────────────────────────────────────
export const documentKeys = {
  all:     ['documents']                                as const,
  lists:   () => [...documentKeys.all, 'list']          as const,
  list:    () => [...documentKeys.lists()]              as const,
  details: () => [...documentKeys.all, 'detail']        as const,
  detail:  (id: string) => [...documentKeys.details(), id] as const,
}

export const documentQueries = {
  list: () =>
    queryOptions({
      queryKey: documentKeys.list(),
      queryFn:  documentsApi.list,
      staleTime: 2 * 60 * 1000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey:  documentKeys.detail(id),
      queryFn:   () => documentsApi.get(id),
      staleTime: 0, // always fresh in editor
    }),
}

// ── Workflow Keys ──────────────────────────────────────────────────────
export const workflowKeys = {
  all:     ['workflows']                                  as const,
  lists:   () => [...workflowKeys.all, 'list']            as const,
  list:    () => [...workflowKeys.lists()]                as const,
  details: () => [...workflowKeys.all, 'detail']          as const,
  detail:  (id: string) => [...workflowKeys.details(), id] as const,
}

export const workflowQueries = {
  list: () =>
    queryOptions({
      queryKey: workflowKeys.list(),
      queryFn:  workflowsApi.list,
      staleTime: 2 * 60 * 1000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: workflowKeys.detail(id),
      queryFn:  () => workflowsApi.get(id),
      staleTime: 2 * 60 * 1000,
    }),
}

// ── Team Keys ──────────────────────────────────────────────────────────
export const teamKeys = {
  all:     ['teams']                               as const,
  lists:   () => [...teamKeys.all, 'list']         as const,
  list:    () => [...teamKeys.lists()]             as const,
  details: () => [...teamKeys.all, 'detail']       as const,
  detail:  (id: string) => [...teamKeys.details(), id] as const,
  members: (teamId: string) => [...teamKeys.detail(teamId), 'members'] as const,
}

export const teamQueries = {
  list: () =>
    queryOptions({
      queryKey: teamKeys.list(),
      queryFn:  teamsApi.list,
      staleTime: 5 * 60 * 1000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: teamKeys.detail(id),
      queryFn:  () => teamsApi.get(id),
      staleTime: 5 * 60 * 1000,
    }),
  members: (teamId: string) =>
    queryOptions({
      queryKey: teamKeys.members(teamId),
      queryFn:  () => teamMembersApi.list(teamId),
      staleTime: 5 * 60 * 1000,
      enabled:   !!teamId,
    }),
}
