'use client'

import { useState } from 'react'
import { LuPlus, LuLayoutGrid, LuList } from 'react-icons/lu'
import { KanbanBoard } from '@/components/tasks/KanbanBoard'
import { TaskList } from '@/components/tasks/TaskList'
import { TaskDialog } from '@/components/tasks/TaskDialog'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { TaskSkeleton } from '@/components/loaders/TaskSkeleton'
import { EmptyTasks } from '@/components/empty/EmptyTasks'
import { QueryErrorBoundary } from '@/components/QueryErrorBoundary'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Button } from '@/components/ui/button'
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '@/lib/hooks/useTasks'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'
import type { CreateTaskInput } from '@/lib/schemas/task.schema'

function TasksContent() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban')
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [createStatus, setCreateStatus] = useState<Task['status']>('todo')
  const [editTask, setEditTask] = useState<Task | null>(null)

  const { tasks, isLoading, updateTaskStatus } = useTasks()
  const createTaskMutation = useCreateTask()
  const updateTaskMutation = useUpdateTask()
  const deleteTaskMutation = useDeleteTask()

  function handleAddTask(status: Task['status']) {
    setCreateStatus(status)
    setCreateDialogOpen(true)
  }

  async function handleCreate(data: CreateTaskInput) {
    await createTaskMutation.mutateAsync({ ...data, status: createStatus })
    setCreateDialogOpen(false)
  }

  async function handleUpdate(data: CreateTaskInput) {
    if (!editTask) return
    await updateTaskMutation.mutateAsync({ id: editTask.id, data })
    setEditTask(null)
  }

  return (
    <div className="max-w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Tasks</h2>
          <p className="text-muted-foreground text-sm mt-1">{tasks.length} tasks total</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 bg-muted/50 rounded-lg p-1">
            <button
              onClick={() => setView('kanban')}
              className={cn(
                'w-8 h-8 rounded-md flex items-center justify-center transition-colors',
                view === 'kanban' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              )}
              aria-label="Kanban view"
            >
              <LuLayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                'w-8 h-8 rounded-md flex items-center justify-center transition-colors',
                view === 'list' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              )}
              aria-label="List view"
            >
              <LuList className="w-4 h-4" />
            </button>
          </div>

          <TaskDialog
            trigger={
              <Button className="gap-2">
                <LuPlus className="w-4 h-4" />
                New Task
              </Button>
            }
            defaultStatus={createStatus}
            onSubmit={handleCreate}
            isPending={createTaskMutation.isPending}
            open={createDialogOpen}
            onOpenChange={setCreateDialogOpen}
          />
        </div>
      </div>

      {/* Edit task dialog */}
      {editTask && (
        <TaskDialog
          trigger={<span />}
          task={editTask}
          onSubmit={handleUpdate}
          isPending={updateTaskMutation.isPending}
          open={!!editTask}
          onOpenChange={(open) => { if (!open) setEditTask(null) }}
        />
      )}

      {isLoading ? (
        <TaskSkeleton />
      ) : tasks.length === 0 ? (
        <EmptyTasks onCreateTask={() => setCreateDialogOpen(true)} />
      ) : view === 'kanban' ? (
        <KanbanBoard
          tasks={tasks}
          onTaskMove={(taskId, status) => updateTaskStatus({ id: taskId, status })}
          onAddTask={handleAddTask}
          onEditTask={setEditTask}
          onDeleteTask={(id) => deleteTaskMutation.mutate(id)}
        />
      ) : (
        <TaskList
          tasks={tasks}
          onStatusChange={(taskId, status) => updateTaskStatus({ id: taskId, status })}
          onEditTask={setEditTask}
          onDeleteTask={(id) => deleteTaskMutation.mutate(id)}
        />
      )}
    </div>
  )
}

export default function TasksPage() {
  return (
    <PageWrapper>
      <QueryErrorBoundary>
        <TasksContent />
      </QueryErrorBoundary>
    </PageWrapper>
  )
}
