'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/types'

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mr-2 mt-1">
          <span className="text-[10px] font-bold text-cyan-400">AI</span>
        </div>
      )}
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-md'
            : 'bg-muted text-foreground rounded-bl-md'
        )}
      >
        {message.content}
        {message.streaming && (
          <span className="inline-flex gap-0.5 ml-1">
            <span className="w-1 h-1 rounded-full bg-current animate-bounce [animation-delay:0ms]" />
            <span className="w-1 h-1 rounded-full bg-current animate-bounce [animation-delay:150ms]" />
            <span className="w-1 h-1 rounded-full bg-current animate-bounce [animation-delay:300ms]" />
          </span>
        )}
      </div>
      {isUser && (
        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 ml-2 mt-1">
          <span className="text-[10px] font-bold text-primary">Me</span>
        </div>
      )}
    </motion.div>
  )
}
