'use client'

import { LuCalendar, LuFlag, LuCircleCheck, LuCircle, LuPencil, LuTrash2 } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

const priorityColors: Record<string, string> = {
  low: 'text-slate-400',
  medium: 'text-amber-400',
  high: 'text-orange-400',
  urgent: 'text-red-400',
}

const statusIcons: Record<string, React.ReactNode> = {
  todo: <LuCircle className="w-4 h-4 text-muted-foreground" />,
  in_progress: <LuCircle className="w-4 h-4 text-blue-400" />,
  review: <LuCircle className="w-4 h-4 text-amber-400" />,
  done: <LuCircleCheck className="w-4 h-4 text-emerald-400" />,
}

interface TaskListProps {
  tasks: Task[]
  onStatusChange: (taskId: string, status: Task['status']) => void
  onEditTask?: (task: Task) => void
  onDeleteTask?: (id: string) => void
}

export function TaskList({ tasks, onStatusChange, onEditTask, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">No tasks found</p>
        <p className="text-sm mt-1">Create your first task to get started</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-start gap-3 bg-card border border-border rounded-xl px-4 py-3 hover:border-primary/30 transition-colors"
        >
          <button
            onClick={() =>
              onStatusChange(task.id, task.status === 'done' ? 'todo' : 'done')
            }
            className="mt-0.5 shrink-0"
            aria-label={task.status === 'done' ? 'Mark incomplete' : 'Mark complete'}
          >
            {statusIcons[task.status]}
          </button>
          <div className="flex-1 min-w-0">
            <p
              className={cn(
                'text-sm font-medium',
                task.status === 'done'
                  ? 'line-through text-muted-foreground'
                  : 'text-foreground'
              )}
            >
              {task.title}
            </p>
            {task.description && (
              <p className="text-xs text-muted-foreground mt-0.5 truncate">{task.description}</p>
            )}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <LuFlag className={cn('w-3.5 h-3.5', priorityColors[task.priority])} />
            {task.due_date && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <LuCalendar className="w-3 h-3" />
                {new Date(task.due_date).toLocaleDateString()}
              </div>
            )}
            {onEditTask && (
              <button
                onClick={() => onEditTask(task)}
                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Edit task"
              >
                <LuPencil className="w-3.5 h-3.5" />
              </button>
            )}
            {onDeleteTask && (
              <button
                onClick={() => onDeleteTask(task.id)}
                className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Delete task"
              >
                <LuTrash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
