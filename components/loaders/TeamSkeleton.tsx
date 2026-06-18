import { Skeleton } from '@/components/ui/skeleton'

function MemberRowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-3 py-2.5">
      <Skeleton className="w-9 h-9 rounded-full shrink-0" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
      <Skeleton className="h-5 w-16 rounded-md" />
    </div>
  )
}

export function TeamSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-1">
      {Array.from({ length: 4 }).map((_, i) => (
        <MemberRowSkeleton key={i} />
      ))}
    </div>
  )
}
