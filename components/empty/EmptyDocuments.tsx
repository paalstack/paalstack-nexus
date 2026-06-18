import { LuFileText, LuPlus } from 'react-icons/lu'
import { Button } from '@/components/ui/button'

interface EmptyDocumentsProps {
  onCreateDocument?: () => void
}

export function EmptyDocuments({ onCreateDocument }: EmptyDocumentsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
        <LuFileText className="w-7 h-7 text-muted-foreground" />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold text-foreground">No documents found</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Create your first document to start writing and collaborating.
        </p>
      </div>
      {onCreateDocument && (
        <Button onClick={onCreateDocument} className="gap-2">
          <LuPlus className="w-4 h-4" />
          New Document
        </Button>
      )}
    </div>
  )
}
