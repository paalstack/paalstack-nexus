'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { LuGripVertical, LuCalendar, LuFlag, LuPencil, LuTrash2 } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

const priorityColors: Record<string, string> = {
  low: 'text-slate-400',
  medium: 'text-amber-400',
  high: 'text-orange-400',
  urgent: 'text-red-400',
}

interface TaskCardProps {
  task: Task
  overlay?: boolean
  onEdit?: () => void
  onDelete?: () => void
}

export function TaskCard({ task, overlay = false, onEdit, onDelete }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group bg-card border border-border rounded-xl p-4 cursor-default',
        'hover:border-primary/30 transition-colors duration-150',
        isDragging && !overlay && 'opacity-40',
        overlay && 'shadow-2xl rotate-2 border-primary/40'
      )}
    >
      <div className="flex items-start gap-2">
        <button
          {...attributes}
          {...listeners}
          className="mt-0.5 p-0.5 rounded text-muted-foreground/40 hover:text-muted-foreground cursor-grab active:cursor-grabbing"
          aria-label="Drag to reorder"
        >
          <LuGripVertical className="w-3.5 h-3.5" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground leading-snug">{task.title}</p>
          {task.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2.5">
            <LuFlag className={cn('w-3 h-3', priorityColors[task.priority])} />
            <span className={cn('text-xs font-medium capitalize', priorityColors[task.priority])}>
              {task.priority}
            </span>
            {task.due_date && (
              <>
                <span className="text-muted-foreground/40">·</span>
                <LuCalendar className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {new Date(task.due_date).toLocaleDateString()}
                </span>
              </>
            )}
          </div>
          {!overlay && (onEdit ?? onDelete) && (
            <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {onEdit && (
                <button
                  onClick={(e) => { e.stopPropagation(); onEdit() }}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Edit task"
                >
                  <LuPencil className="w-3 h-3" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete() }}
                  className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                  aria-label="Delete task"
                >
                  <LuTrash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
