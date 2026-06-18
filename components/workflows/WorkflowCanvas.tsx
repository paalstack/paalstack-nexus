'use client'

import { useCallback, useState } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type Connection,
  BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { WorkflowNode, type WorkflowNodeData } from './WorkflowNode'
import { LuPlus, LuSave } from 'react-icons/lu'
import { cn } from '@/lib/utils'

const nodeTypes = {
  workflowNode: WorkflowNode,
}

const initialNodes: Node<WorkflowNodeData>[] = [
  {
    id: '1',
    type: 'workflowNode',
    position: { x: 250, y: 80 },
    data: { label: 'Form Submission', type: 'trigger', description: 'When a form is submitted' },
  },
  {
    id: '2',
    type: 'workflowNode',
    position: { x: 250, y: 220 },
    data: { label: 'Send Email', type: 'action', description: 'Notify team members' },
  },
  {
    id: '3',
    type: 'workflowNode',
    position: { x: 100, y: 360 },
    data: { label: 'Is Premium?', type: 'condition', description: 'Check user tier' },
  },
  {
    id: '4',
    type: 'workflowNode',
    position: { x: 380, y: 360 },
    data: { label: 'Create Task', type: 'action', description: 'Auto-create follow-up task' },
  },
  {
    id: '5',
    type: 'workflowNode',
    position: { x: 250, y: 500 },
    data: { label: 'Log Activity', type: 'output', description: 'Record to activity log' },
  },
]

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
]

interface WorkflowCanvasProps {
  initialNodesData?: Node<WorkflowNodeData>[]
  initialEdgesData?: Edge[]
  onSave?: (nodes: unknown[], edges: unknown[]) => void | Promise<void>
}

export function WorkflowCanvas({ initialNodesData, initialEdgesData, onSave }: WorkflowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WorkflowNodeData>>(
    (initialNodesData ?? initialNodes) as Node<WorkflowNodeData>[]
  )
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdgesData ?? initialEdges)
  const [saving, setSaving] = useState(false)

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: true }, eds)),
    [setEdges]
  )

  function addNode(type: WorkflowNodeData['type']) {
    const newNode: Node<WorkflowNodeData> = {
      id: crypto.randomUUID(),
      type: 'workflowNode',
      position: { x: Math.random() * 300 + 100, y: Math.random() * 200 + 100 },
      data: { label: `New ${type}`, type },
    }
    setNodes((nds) => [...nds, newNode])
  }

  async function handleSave() {
    setSaving(true)
    await onSave?.(nodes as Node<WorkflowNodeData>[], edges)
    setSaving(false);
  }

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center gap-2 flex-wrap">
        {(['trigger', 'action', 'condition', 'output'] as const).map((type) => (
          <button
            key={type}
            onClick={() => addNode(type)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
              type === 'trigger' && 'border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10',
              type === 'action' && 'border-blue-500/40 text-blue-400 hover:bg-blue-500/10',
              type === 'condition' && 'border-amber-500/40 text-amber-400 hover:bg-amber-500/10',
              type === 'output' && 'border-violet-500/40 text-violet-400 hover:bg-violet-500/10'
            )}
          >
            <LuPlus className="w-3 h-3" />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
        <div className="ml-auto">
          <button
            onClick={handleSave}
            disabled={saving}
            className={cn(
              'flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors',
              'bg-primary text-primary-foreground hover:bg-primary/90',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <LuSave className="w-3.5 h-3.5" />
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-125 rounded-xl overflow-hidden border border-border">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          colorMode="dark"
          className="bg-background"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1}
            color="oklch(0.30 0.025 258)"
          />
          <Controls className="[&_button]:bg-card [&_button]:border-border [&_button]:text-foreground" />
          <MiniMap
            className="bg-card! border! border-border!"
            nodeColor={(node) => {
              const d = node.data as unknown as WorkflowNodeData
              switch (d.type) {
                case 'trigger': return '#10b981'
                case 'action': return '#3b82f6'
                case 'condition': return '#f59e0b'
                case 'output': return '#8b5cf6'
                default: return '#6b7280'
              }
            }}
          />
        </ReactFlow>
      </div>
    </div>
  )
}
