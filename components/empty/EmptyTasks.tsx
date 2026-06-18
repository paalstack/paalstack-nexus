import { LuClipboardList, LuPlus } from 'react-icons/lu'
import { Button } from '@/components/ui/button'

interface EmptyTasksProps {
  onCreateTask?: () => void
}

export function EmptyTasks({ onCreateTask }: EmptyTasksProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
        <LuClipboardList className="w-7 h-7 text-muted-foreground" />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold text-foreground">No tasks found</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Create your first task to start tracking work across your team.
        </p>
      </div>
      {onCreateTask && (
        <Button onClick={onCreateTask} className="gap-2">
          <LuPlus className="w-4 h-4" />
          Create Task
        </Button>
      )}
    </div>
  )
}
