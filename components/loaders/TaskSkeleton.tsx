import { Skeleton } from '@/components/ui/skeleton'

function TaskCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-3.5 space-y-2.5">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-12 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  )
}

function TaskColumnSkeleton() {
  return (
    <div className="flex flex-col min-w-[260px] w-64 flex-shrink-0 space-y-2.5">
      <div className="flex items-center gap-2 mb-3">
        <Skeleton className="h-5 w-8 rounded-md" />
        <Skeleton className="h-4 w-20" />
      </div>
      <TaskCardSkeleton />
      <TaskCardSkeleton />
      <TaskCardSkeleton />
    </div>
  )
}

export function TaskSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      <TaskColumnSkeleton />
      <TaskColumnSkeleton />
      <TaskColumnSkeleton />
      <TaskColumnSkeleton />
    </div>
  )
}
