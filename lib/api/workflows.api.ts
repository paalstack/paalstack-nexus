import client from './client'
import type { Workflow } from '@/types'
import type { CreateWorkflowInput, UpdateWorkflowInput } from '@/lib/schemas/workflow.schema'

export const workflowsApi = {
  list: () =>
    client.get<Workflow[]>('/workflows').then((r) => r.data),

  get: (id: string) =>
    client.get<Workflow>(`/workflows/${id}`).then((r) => r.data),

  create: (data: CreateWorkflowInput) =>
    client.post<Workflow>('/workflows', data).then((r) => r.data),

  update: (id: string, data: UpdateWorkflowInput) =>
    client.patch<Workflow>(`/workflows/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    client.delete(`/workflows/${id}`).then((r) => r.data),
}
