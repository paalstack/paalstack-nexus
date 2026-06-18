'use client'

import { LuZap } from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface WorkflowCardProps {
  name: string
  nodeCount?: number
  status?: 'active' | 'draft' | 'paused'
  onClick?: () => void
}

type WorkflowStatus = NonNullable<WorkflowCardProps['status']>

const STATUS_STYLES: Record<WorkflowStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-green-500/15 text-green-500' },
  draft:  { label: 'Draft',  className: 'bg-secondary text-secondary-foreground' },
  paused: { label: 'Paused', className: 'bg-amber-500/15 text-amber-500' },
}

export function WorkflowCard({ name, nodeCount, status = 'draft', onClick }: WorkflowCardProps) {
  const statusConfig = STATUS_STYLES[status]

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left bg-card border border-border rounded-xl p-4',
        'hover:border-primary/50 transition-colors cursor-pointer',
        'flex items-start gap-3',
      )}
    >
      <span className="mt-0.5 shrink-0 w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
        <LuZap className="w-4 h-4" />
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{name}</p>

        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', statusConfig.className)}>
            {statusConfig.label}
          </span>
          {nodeCount !== undefined && (
            <span className="text-xs text-muted-foreground">
              {nodeCount} {nodeCount === 1 ? 'node' : 'nodes'}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
