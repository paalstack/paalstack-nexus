'use client'

import { useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { LuArrowLeft, LuSave, LuTrash2 } from 'react-icons/lu'
import { DocumentEditor } from '@/components/documents/DocumentEditor'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { QueryErrorBoundary } from '@/components/QueryErrorBoundary'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { useDocument, useUpdateDocument, useDeleteDocument } from '@/lib/hooks/useDocuments'
import { cn } from '@/lib/utils'

function DocumentEditorContent({ id }: { id: string }) {
  const router = useRouter()
  const { data: doc, isLoading } = useDocument(id)
  const updateMutation = useUpdateDocument()
  const deleteMutation = useDeleteDocument()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState<Record<string, unknown> | null>(null)
  const [dirty, setDirty] = useState(false)

  // Sync from query data when first loaded
  const [initialized, setInitialized] = useState(false)
  if (doc && !initialized) {
    setTitle(doc.title)
      setContent(doc.content as Record<string, unknown> | null)
    setInitialized(true)
  }

  const handleSave = useCallback(async () => {
    if (!doc) return
    await updateMutation.mutateAsync({
      id: doc.id,
      data: { title: title || 'Untitled Document', content: content ?? undefined },
    })
    setDirty(false)
  }, [doc, title, content, updateMutation])

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-24" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-16" />
          </div>
        </div>
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    )
  }

  if (!doc) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <p className="text-muted-foreground">Document not found.</p>
        <Button
          variant="outline"
          onClick={() => router.push('/dashboard/documents')}
          className="mt-4"
        >
          Back to Documents
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push('/dashboard/documents')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <LuArrowLeft className="w-4 h-4" />
          Documents
        </button>
        <div className="flex items-center gap-2">
          <DeleteDialog
            trigger={
              <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-destructive">
                <LuTrash2 className="w-3.5 h-3.5" />
                Delete
              </Button>
            }
            entityName="document"
            onConfirm={() => deleteMutation.mutateAsync(doc.id)}
            isPending={deleteMutation.isPending}
          />
          <Button
            onClick={handleSave}
            disabled={updateMutation.isPending}
            size="sm"
            className="gap-1.5"
          >
            {updateMutation.isPending ? (
              <>
                <Spinner className="h-3.5 w-3.5" />
                Saving…
              </>
            ) : (
              <>
                <LuSave className="w-3.5 h-3.5" />
                {dirty ? 'Save' : 'Saved'}
              </>
            )}
          </Button>
        </div>
      </div>

      <input
        type="text"
        value={title}
        onChange={(e) => { setTitle(e.target.value); setDirty(true) }}
        placeholder="Document title"
        className={cn(
          'w-full text-3xl font-bold bg-transparent border-none outline-none text-foreground',
          'placeholder:text-muted-foreground/50'
        )}
      />

      <DocumentEditor
        content={content}
        onUpdate={(c) => { setContent(c as Record<string, unknown>); setDirty(true) }}
      />
    </div>
  )
}

export default function DocumentEditorPage() {
  const params = useParams()
  const id = params.id as string

  return (
    <PageWrapper>
      <QueryErrorBoundary>
        <DocumentEditorContent id={id} />
      </QueryErrorBoundary>
    </PageWrapper>
  )
}
