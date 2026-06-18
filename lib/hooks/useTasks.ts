'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { tasksApi } from '@/lib/api/tasks.api'
import { taskKeys, taskQueries } from '@/lib/api/query-keys'
import { toasts } from '@/lib/utils/toast'
import type { Task } from '@/types'
import type { CreateTaskInput, UpdateTaskInput } from '@/lib/schemas/task.schema'

export function useTasks() {
  const queryClient = useQueryClient()

  const { data: tasks = [], isLoading, error } = useQuery(taskQueries.list())

  const createTaskMutation = useMutation({
    mutationKey: ['create-task'],
    mutationFn: (data: CreateTaskInput) => tasksApi.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toasts.created('Task')
    },
    onError: () => toasts.error('create', 'task'),
  })

  const updateTaskMutation = useMutation({
    mutationKey: ['update-task'],
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskInput }) =>
      tasksApi.update(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(taskKeys.list(), (old: Task[] | undefined) =>
        old?.map((t) => (t.id === updated.id ? updated : t)) ?? []
      )
      void queryClient.invalidateQueries({ queryKey: taskKeys.detail(updated.id) })
      toasts.updated('Task')
    },
    onError: () => toasts.error('update', 'task'),
  })

  // Optimistic status update for drag-and-drop (mut-optimistic-updates)
  const updateTaskStatusMutation = useMutation({
    mutationKey: ['update-task-status'],
    mutationFn: ({ id, status }: { id: string; status: Task['status'] }) =>
      tasksApi.update(id, { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.lists() })
      const prev = queryClient.getQueryData<Task[]>(taskKeys.list())
      queryClient.setQueryData(taskKeys.list(), (old: Task[] | undefined) =>
        old?.map((t) => (t.id === id ? { ...t, status } : t)) ?? []
      )
      return { prev }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) {
        queryClient.setQueryData(taskKeys.list(), ctx.prev)
      }
      toasts.error('update', 'task status')
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
    },
  })

  const deleteTaskMutation = useMutation({
    mutationKey: ['delete-task'],
    mutationFn: (id: string) => tasksApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toasts.deleted('Task')
    },
    onError: () => toasts.error('delete', 'task'),
  })

  return {
    tasks,
    isLoading,
    error,
    createTask:       createTaskMutation.mutateAsync,
    isCreating:       createTaskMutation.isPending,
    updateTask:       updateTaskMutation.mutateAsync,
    isUpdating:       updateTaskMutation.isPending,
    updateTaskStatus: updateTaskStatusMutation.mutate,
    deleteTask:       deleteTaskMutation.mutateAsync,
    isDeleting:       deleteTaskMutation.isPending,
  }
}

export function useTask(id: string) {
  return useQuery({
    ...taskQueries.detail(id),
    enabled: !!id,
  })
}

export function useCreateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['create-task'],
    mutationFn: (data: CreateTaskInput) => tasksApi.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toasts.created('Task')
    },
    onError: () => toasts.error('create', 'task'),
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['delete-task'],
    mutationFn: (id: string) => tasksApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toasts.deleted('Task')
    },
    onError: () => toasts.error('delete', 'task'),
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['update-task'],
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskInput }) =>
      tasksApi.update(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(taskKeys.list(), (old: Task[] | undefined) =>
        old?.map((t) => (t.id === updated.id ? updated : t)) ?? []
      )
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toasts.updated('Task')
    },
    onError: () => toasts.error('update', 'task'),
  })
}
