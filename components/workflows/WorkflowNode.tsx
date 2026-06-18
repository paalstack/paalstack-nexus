'use client'

import { memo } from 'react'
import { Handle, Position, useReactFlow, type NodeProps } from '@xyflow/react'
import { LuX } from 'react-icons/lu'
import { cn } from '@/lib/utils'

export interface WorkflowNodeData extends Record<string, unknown> {
  label: string
  type: 'trigger' | 'action' | 'condition' | 'output'
  description?: string
}

const typeStyles: Record<WorkflowNodeData['type'], string> = {
  trigger: 'border-emerald-500/50 bg-emerald-500/10',
  action: 'border-blue-500/50 bg-blue-500/10',
  condition: 'border-amber-500/50 bg-amber-500/10',
  output: 'border-violet-500/50 bg-violet-500/10',
}

const typeBadgeStyles: Record<WorkflowNodeData['type'], string> = {
  trigger: 'bg-emerald-500/20 text-emerald-400',
  action: 'bg-blue-500/20 text-blue-400',
  condition: 'bg-amber-500/20 text-amber-400',
  output: 'bg-violet-500/20 text-violet-400',
}

export const WorkflowNode = memo(function WorkflowNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as WorkflowNodeData
  const { label, type, description } = nodeData
  const { setNodes, setEdges } = useReactFlow()

  function handleDelete() {
    setNodes((nds) => nds.filter((n) => n.id !== id))
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id))
  }

  return (
    <div
      className={cn(
        'group relative min-w-40 max-w-55 rounded-xl border-2 px-4 py-3 shadow-lg',
        typeStyles[type],
        selected && 'ring-2 ring-primary/50 ring-offset-1 ring-offset-background'
      )}
    >
      <button
        onClick={handleDelete}
        className={cn(
          'absolute -top-2 -right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full',
          'border border-border bg-card text-muted-foreground shadow-sm',
          'opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100',
          selected && 'opacity-100'
        )}
        title="Delete node"
      >
        <LuX className="h-3 w-3" />
      </button>
      {type !== 'trigger' && (
        <Handle
          type="target"
          position={Position.Top}
          className="!w-2.5 !h-2.5 !border-2 !border-border !bg-background"
        />
      )}

      <div className="space-y-1.5">
        <span
          className={cn(
            'text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md',
            typeBadgeStyles[type]
          )}
        >
          {type}
        </span>
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground leading-snug">{description}</p>
        )}
      </div>

      {type !== 'output' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-2.5 !h-2.5 !border-2 !border-border !bg-background"
        />
      )}
    </div>
  )
})
