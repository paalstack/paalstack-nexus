import { LuWorkflow, LuPlus } from 'react-icons/lu'
import { Button } from '@/components/ui/button'

interface EmptyWorkflowsProps {
  onCreateWorkflow?: () => void
}

export function EmptyWorkflows({ onCreateWorkflow }: EmptyWorkflowsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
        <LuWorkflow className="w-7 h-7 text-muted-foreground" />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold text-foreground">No workflows found</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Build visual automations by connecting triggers and actions.
        </p>
      </div>
      {onCreateWorkflow && (
        <Button onClick={onCreateWorkflow} className="gap-2">
          <LuPlus className="w-4 h-4" />
          New Workflow
        </Button>
      )}
    </div>
  )
}
