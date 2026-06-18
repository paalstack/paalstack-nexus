'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { workflowsApi } from '@/lib/api/workflows.api'
import { workflowKeys, workflowQueries } from '@/lib/api/query-keys'
import { toasts } from '@/lib/utils/toast'
import type { Workflow } from '@/types'
import type { CreateWorkflowInput, UpdateWorkflowInput } from '@/lib/schemas/workflow.schema'

export function useWorkflows() {
  const queryClient = useQueryClient()

  const { data: workflows = [], isLoading, error } = useQuery(workflowQueries.list())

  const createWorkflowMutation = useMutation({
    mutationKey: ['create-workflow'],
    mutationFn: (data: CreateWorkflowInput) => workflowsApi.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: workflowKeys.lists() })
      toasts.created('Workflow')
    },
    onError: () => toasts.error('create', 'workflow'),
  })

  const updateWorkflowMutation = useMutation({
    mutationKey: ['update-workflow'],
    mutationFn: ({ id, data }: { id: string; data: UpdateWorkflowInput }) =>
      workflowsApi.update(id, data),
    onSuccess: (updated, { data: { name } }) => {
      queryClient.setQueryData(workflowKeys.detail(updated.id), updated)
      queryClient.setQueryData(workflowKeys.list(), (old: Workflow[] | undefined) =>
        old?.map((w) => (w.id === updated.id ? updated : w)) ?? []
      )
      if (name) {
        toasts.updated('Workflow')
      } else {
        toasts.saved('Workflow')
      }
    },
    onError: (_error, { data: { name } }) => {
      if (name) {
        toasts.error('update', 'workflow')
      } else {
        toasts.error('save', 'workflow')
      }
    },
  })

  const deleteWorkflowMutation = useMutation({
    mutationKey: ['delete-workflow'],
    mutationFn: (id: string) => workflowsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: workflowKeys.lists() })
      toasts.deleted('Workflow')
    },
    onError: () => toasts.error('delete', 'workflow'),
  })

  // Save: create new or update existing
  const saveWorkflow = async ({
    id,
    nodes,
    edges,
    name,
    description,
  }: {
    id?: string
    nodes: unknown[]
    edges: unknown[]
    name?: string
    description?: string
  }) => {
    if (id) {
      return updateWorkflowMutation.mutateAsync({
        id,
        data: { nodes: nodes as CreateWorkflowInput['nodes'], edges: edges as CreateWorkflowInput['edges'], name, description },
      })
    }
    return createWorkflowMutation.mutateAsync({
      name: name ?? 'Untitled Workflow',
      nodes: nodes as CreateWorkflowInput['nodes'],
      edges: edges as CreateWorkflowInput['edges'],
      description,
      is_active: false,
    })
  }

  return {
    workflows,
    isLoading,
    error,
    saveWorkflow,
    createWorkflow:   createWorkflowMutation.mutateAsync,
    isCreating:       createWorkflowMutation.isPending,
    updateWorkflow:   updateWorkflowMutation.mutateAsync,
    isUpdating:       updateWorkflowMutation.isPending,
    deleteWorkflow:   deleteWorkflowMutation.mutateAsync,
    isDeleting:       deleteWorkflowMutation.isPending,
  }
}

export function useWorkflow(id: string) {
  return useQuery({
    ...workflowQueries.detail(id),
    enabled: !!id,
  })
}

export function useDeleteWorkflow() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['delete-workflow'],
    mutationFn: (id: string) => workflowsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: workflowKeys.lists() })
      toasts.deleted('Workflow')
    },
    onError: () => toasts.error('delete', 'workflow'),
  })
}
