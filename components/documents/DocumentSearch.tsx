'use client'

import { LuSearch } from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface DocumentSearchProps {
  value: string
  onChange: (value: string) => void
}

export function DocumentSearch({ value, onChange }: DocumentSearchProps) {
  return (
    <div className="relative">
      <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search documents…"
        className={cn(
          'w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-foreground text-sm',
          'placeholder:text-muted-foreground',
          'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
          'transition-colors duration-150'
        )}
      />
    </div>
  )
}
