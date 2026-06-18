'use client'

import { useState } from 'react'
import { LuPlus, LuX } from 'react-icons/lu'
import { DocumentCard } from '@/components/documents/DocumentCard'
import { DocumentSearch } from '@/components/documents/DocumentSearch'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { DocumentSkeleton } from '@/components/loaders/DocumentSkeleton'
import { EmptyDocuments } from '@/components/empty/EmptyDocuments'
import { QueryErrorBoundary } from '@/components/QueryErrorBoundary'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Button } from '@/components/ui/button'
import { useDocuments } from '@/lib/hooks/useDocuments'

function DocumentsContent() {
  const [search, setSearch] = useState('')
  const { documents, isLoading, createDocument, isCreating, deleteDocument, isDeleting } =
    useDocuments()

  const filtered = documents.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Documents</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {documents.length} documents in your workspace
          </p>
        </div>
        <Button onClick={() => createDocument()} disabled={isCreating} className="gap-2">
          <LuPlus className="w-4 h-4" />
          {isCreating ? 'Creating…' : 'New Document'}
        </Button>
      </div>

      <DocumentSearch value={search} onChange={setSearch} />

      {isLoading ? (
        <DocumentSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyDocuments onCreateDocument={() => createDocument()} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <div key={doc.id} className="relative group">
              <DocumentCard doc={doc} />
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <DeleteDialog
                  trigger={
                    <button
                      className="p-1.5 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                      aria-label="Delete document"
                    >
                     <LuX className="w-4 h-4" aria-hidden="true" />
                    </button>
                  }
                  entityName="document"
                  onConfirm={() => deleteDocument(doc.id)}
                  isPending={isDeleting}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function DocumentsPage() {
  return (
    <PageWrapper>
      <QueryErrorBoundary>
        <DocumentsContent />
      </QueryErrorBoundary>
    </PageWrapper>
  )
}
