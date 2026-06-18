'use client'

import { motion } from 'framer-motion'
import type { ChatMessage as ChatMessageType } from '@/types'
import { ChatBubble } from './ChatBubble'
import { MarkdownRenderer } from './MarkdownRenderer'
import { MessageActions } from './MessageActions'
import { StreamingIndicator } from './StreamingIndicator'
import { TypingIndicator } from './TypingIndicator'

interface ChatMessageProps {
  message: ChatMessageType
  onRegenerate?: () => void
  onEdit?: (id: string, content: string) => void
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export function ChatMessage({ message, onRegenerate, onEdit }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const isStreaming = message.streaming === true
  const isEmpty = !message.content && isStreaming

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex group ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mr-2 mt-1">
          <span className="text-[10px] font-bold text-cyan-400">AI</span>
        </div>
      )}

      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <ChatBubble role={message.role === 'system' ? 'assistant' : message.role}>
          {isUser ? (
            <span className="whitespace-pre-wrap">{message.content}</span>
          ) : isEmpty ? (
            <TypingIndicator />
          ) : (
            <>
              <MarkdownRenderer content={message.content} />
              <StreamingIndicator visible={isStreaming} />
            </>
          )}
        </ChatBubble>

        <MessageActions
          role={isUser ? 'user' : 'assistant'}
          content={message.content}
          messageId={message.id}
          onRegenerate={onRegenerate}
          onEdit={onEdit}
        />

        <span className="text-xs text-muted-foreground mt-1 px-1">
          {formatTime(message.created_at)}
        </span>
      </div>

      {isUser && (
        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 ml-2 mt-1">
          <span className="text-[10px] font-bold text-primary">Me</span>
        </div>
      )}
    </motion.div>
  )
}
