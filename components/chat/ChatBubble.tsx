'use client'

import { cn } from '@/lib/utils'

interface ChatBubbleProps {
  role: 'user' | 'assistant'
  children: React.ReactNode
  className?: string
}

export function ChatBubble({ role, children, className }: ChatBubbleProps) {
  const isUser = role === 'user'

  return (
    <div
      className={cn(
        'max-w-[80%] px-4 py-3 text-sm min-w-48',
        isUser
          ? 'bg-primary text-primary-foreground rounded-2xl rounded-br-sm'
          : 'bg-muted text-foreground rounded-2xl rounded-bl-sm',
        className
      )}
    >
      {children}
    </div>
  )
}
