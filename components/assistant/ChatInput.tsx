'use client'

import { useRef } from 'react'
import { LuSend } from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
}

export function ChatInput({ value, onChange, onSubmit, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!disabled && value.trim()) onSubmit()
    }
  }

  function handleInput() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  return (
    <div className="flex items-center gap-2 bg-muted/30 border border-border rounded-2xl px-4 py-3">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          handleInput()
        }}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything… (Enter to send, Shift+Enter for newline)"
        rows={1}
        disabled={disabled}
        className={cn(
          'flex-1 bg-transparent text-foreground text-sm resize-none outline-none',
          'placeholder:text-muted-foreground',
          'disabled:opacity-50'
        )}
      />
      <button
        onClick={onSubmit}
        disabled={disabled || !value.trim()}
        className={cn(
          'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
          'bg-primary text-primary-foreground',
          'hover:bg-primary/90 transition-colors',
          'disabled:opacity-40 disabled:cursor-not-allowed'
        )}
        aria-label="Send message"
      >
        <LuSend className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
