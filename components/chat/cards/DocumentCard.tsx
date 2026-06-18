'use client'

import { LuFileText } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import { formatDistanceToNow } from '@/lib/utils/formatting'

interface DocumentCardProps {
  title: string
  excerpt?: string
  updatedAt?: string
  onClick?: () => void
}

export function DocumentCard({ title, excerpt, updatedAt, onClick }: DocumentCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left bg-card border border-border rounded-xl p-4',
        'hover:border-primary/50 transition-colors cursor-pointer',
        'flex items-start gap-3',
      )}
    >
      <span className="mt-0.5 shrink-0 w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
        <LuFileText className="w-4 h-4" />
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{title}</p>
        {excerpt && (
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{excerpt}</p>
        )}
        {updatedAt && (
          <p className="text-xs text-muted-foreground/70 mt-1">
            Updated {formatDistanceToNow(new Date(updatedAt))}
          </p>
        )}
      </div>
    </button>
  )
}
