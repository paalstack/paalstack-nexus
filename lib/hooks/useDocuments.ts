'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { documentsApi } from '@/lib/api/documents.api'
import { documentKeys, documentQueries } from '@/lib/api/query-keys'
import { toasts } from '@/lib/utils/toast'
import type { Document } from '@/types'
import type { UpdateDocumentInput } from '@/lib/schemas/document.schema'

export function useDocuments() {
  const queryClient = useQueryClient()
  const router = useRouter()

  const { data: documents = [], isLoading, error } = useQuery(documentQueries.list())

  const createDocumentMutation = useMutation({
    mutationKey: ['create-document'],
    mutationFn: () => documentsApi.create(),
    onSuccess: (doc) => {
      void queryClient.invalidateQueries({ queryKey: documentKeys.lists() })
      toasts.created('Document')
      router.push(`/dashboard/documents/${doc.id}`)
    },
    onError: () => toasts.error('create', 'document'),
  })

  const deleteDocumentMutation = useMutation({
    mutationKey: ['delete-document'],
    mutationFn: (id: string) => documentsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: documentKeys.lists() })
      toasts.deleted('Document')
    },
    onError: () => toasts.error('delete', 'document'),
  })

  const getDocument = (id: string) =>
    queryClient.getQueryData<Document>(documentKeys.detail(id))

  return {
    documents,
    isLoading,
    error,
    createDocument:   createDocumentMutation.mutateAsync,
    isCreating:       createDocumentMutation.isPending,
    deleteDocument:   deleteDocumentMutation.mutateAsync,
    isDeleting:       deleteDocumentMutation.isPending,
    getDocument,
  }
}

export function useDocument(id: string) {
  const queryClient = useQueryClient()

  return useQuery({
    ...documentQueries.detail(id),
    enabled: !!id,
    placeholderData: () => {
      const list = queryClient.getQueryData<Document[]>(documentKeys.list())
      return list?.find((d) => d.id === id)
    },
  })
}

export function useUpdateDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['update-document'],
    mutationFn: ({ id, data }: { id: string; data: UpdateDocumentInput }) =>
      documentsApi.update(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(documentKeys.detail(updated.id), updated)
      queryClient.setQueryData(documentKeys.list(), (old: Document[] | undefined) =>
        old?.map((d) => (d.id === updated.id ? updated : d)) ?? []
      )
      toasts.updated('Document')
    },
    onError: () => toasts.error('update', 'document'),
  })
}

export function useDeleteDocument() {
  const queryClient = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationKey: ['delete-document'],
    mutationFn: (id: string) => documentsApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: documentKeys.lists() })
      toasts.deleted('Document')
      router.push('/dashboard/documents')
    },
    onError: () => toasts.error('delete', 'document'),
  })
}
