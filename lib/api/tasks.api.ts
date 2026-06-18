import client from './client'
import type { Task } from '@/types'
import type { CreateTaskInput, UpdateTaskInput } from '@/lib/schemas/task.schema'

export const tasksApi = {
  list: () =>
    client.get<Task[]>('/tasks').then((r) => r.data),

  get: (id: string) =>
    client.get<Task>(`/tasks/${id}`).then((r) => r.data),

  create: (data: CreateTaskInput) =>
    client.post<Task>('/tasks', data).then((r) => r.data),

  update: (id: string, data: UpdateTaskInput) =>
    client.patch<Task>(`/tasks/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    client.delete(`/tasks/${id}`).then((r) => r.data),
}
