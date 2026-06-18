'use client'

import Link from 'next/link'
import { LuFileText, LuClock } from 'react-icons/lu'
import { formatDistanceToNow } from '@/lib/utils/formatting'
import type { Document } from '@/types'

interface DocumentCardProps {
  doc: Document
}

export function DocumentCard({ doc }: DocumentCardProps) {
  return (
    <Link
      href={`/dashboard/documents/${doc.id}`}
      className="group block bg-card border border-border rounded-xl p-5 hover:border-primary/40 hover:bg-card/80 transition-all duration-150"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
          <LuFileText className="w-4 h-4 text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {doc.title}
          </h3>
          {doc.tags && doc.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {doc.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-medium px-1.5 py-0.5 bg-muted rounded-md text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="flex items-center gap-1 mt-2">
            <LuClock className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(doc.updated_at))}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
