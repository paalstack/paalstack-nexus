import client from './client'
import type { Document } from '@/types'
import type { CreateDocumentInput, UpdateDocumentInput } from '@/lib/schemas/document.schema'

export const documentsApi = {
  list: () =>
    client.get<Document[]>('/documents').then((r) => r.data),

  get: (id: string) =>
    client.get<Document>(`/documents/${id}`).then((r) => r.data),

  create: (data?: CreateDocumentInput) =>
    client
      .post<Document>('/documents', data ?? { title: 'Untitled Document' })
      .then((r) => r.data),

  update: (id: string, data: UpdateDocumentInput) =>
    client.patch<Document>(`/documents/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    client.delete(`/documents/${id}`).then((r) => r.data),
}
