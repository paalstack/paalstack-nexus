'use client'

import { cn } from '@/lib/utils'

interface StreamingIndicatorProps {
  visible: boolean
}

export function StreamingIndicator({ visible }: StreamingIndicatorProps) {
  if (!visible) return null

  return (
    <span
      className={cn(
        'inline-block w-0.5 h-[1em] bg-current align-middle ml-0.5',
        'animate-[blink_1s_step-start_infinite]'
      )}
      aria-hidden="true"
    />
  )
}
