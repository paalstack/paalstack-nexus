'use client'

import { LuCalendar } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/utils/formatting'
import type { TaskStatus, TaskPriority } from '@/types'

interface TaskCardProps {
  title: string
  status: TaskStatus
  priority?: TaskPriority
  dueDate?: string
  onClick?: () => void
}

const STATUS_STYLES: Record<TaskStatus, { label: string; className: string }> = {
  todo:        { label: 'To Do',       className: 'bg-secondary text-secondary-foreground' },
  in_progress: { label: 'In Progress', className: 'bg-blue-500/15 text-blue-500' },
  review:      { label: 'Review',      className: 'bg-amber-500/15 text-amber-500' },
  done:        { label: 'Done',        className: 'bg-green-500/15 text-green-500' },
}

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low:    'bg-secondary',
  medium: 'bg-yellow-400',
  high:   'bg-orange-500',
  urgent: 'bg-red-500',
}

export function TaskCard({ title, status, priority, dueDate, onClick }: TaskCardProps) {
  const statusConfig = STATUS_STYLES[status]

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left bg-card border border-border rounded-xl p-4',
        'hover:border-primary/50 transition-colors cursor-pointer',
      )}
    >
      <div className="flex items-start gap-2">
        {priority && (
          <span
            className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', PRIORITY_COLORS[priority])}
            title={`Priority: ${priority}`}
          />
        )}
        <p className="flex-1 text-sm font-medium text-foreground">{title}</p>
      </div>

      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', statusConfig.className)}>
          {statusConfig.label}
        </span>
        {dueDate && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <LuCalendar className="w-3 h-3" />
            {formatDate(dueDate)}
          </span>
        )}
      </div>
    </button>
  )
}
