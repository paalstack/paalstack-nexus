'use client'

import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { LuPlus } from 'react-icons/lu'
import { TaskCard } from './TaskCard'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

const COLUMNS: { id: Task['status']; label: string; color: string }[] = [
  { id: 'todo', label: 'To Do', color: 'bg-slate-500/20 text-slate-400' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-blue-500/20 text-blue-400' },
  { id: 'review', label: 'Review', color: 'bg-amber-500/20 text-amber-400' },
  { id: 'done', label: 'Done', color: 'bg-emerald-500/20 text-emerald-400' },
]

function KanbanColumn({
  status,
  label,
  color,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: {
  status: Task['status']
  label: string
  color: string
  tasks: Task[]
  onAddTask: (status: Task['status']) => void
  onEditTask?: (task: Task) => void
  onDeleteTask?: (id: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <div className="flex flex-col min-w-[260px] w-64 flex-shrink-0">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wide', color)}>
            {tasks.length}
          </span>
          <h3 className="text-sm font-semibold text-foreground">{label}</h3>
        </div>
        <button
          onClick={() => onAddTask(status)}
          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label={`Add task to ${label}`}
        >
          <LuPlus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 min-h-[200px] space-y-2.5 rounded-xl p-2 transition-colors',
          isOver ? 'bg-primary/5' : 'bg-transparent'
        )}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask ? () => onEditTask(task) : undefined}
              onDelete={onDeleteTask ? () => onDeleteTask(task.id) : undefined}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  )
}

interface KanbanBoardProps {
  tasks: Task[]
  onTaskMove: (taskId: string, newStatus: Task['status']) => void
  onAddTask: (status: Task['status']) => void
  onEditTask?: (task: Task) => void
  onDeleteTask?: (id: string) => void
}

export function KanbanBoard({ tasks, onTaskMove, onAddTask, onEditTask, onDeleteTask }: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  function handleDragStart(event: DragStartEvent) {
    const task = tasks.find((t) => t.id === event.active.id)
    setActiveTask(task ?? null)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveTask(null)

    if (!over) return

    const taskId = active.id as string
    const overId = over.id as string

    const isColumn = COLUMNS.some((c) => c.id === overId)
    if (isColumn) {
      onTaskMove(taskId, overId as Task['status'])
      return
    }

    const overTask = tasks.find((t) => t.id === overId)
    if (overTask && overTask.status !== tasks.find((t) => t.id === taskId)?.status) {
      onTaskMove(taskId, overTask.status)
    }
  }

  const tasksByStatus = COLUMNS.reduce<Record<string, Task[]>>((acc, col) => {
    acc[col.id] = tasks.filter((t) => t.status === col.id)
    return acc
  }, {})

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            status={col.id}
            label={col.label}
            color={col.color}
            tasks={tasksByStatus[col.id] ?? []}
            onAddTask={onAddTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} overlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
