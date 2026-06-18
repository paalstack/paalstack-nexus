'use client'

import { useEffect, useRef } from 'react'
import { LuTrash2 } from 'react-icons/lu'
import { ChatMessage } from './ChatMessage'
import { WelcomeScreen } from './WelcomeScreen'
import { ErrorMessage } from './ErrorMessage'
import { ChatInput } from '@/components/assistant/ChatInput'
import { useChatStore } from '@/lib/stores/useChatStore'
import { parseSSEStream } from '@/lib/openrouter/stream'
import type { ChatMessage as ChatMessageType } from '@/types'

interface ChatContainerProps {
  documentContext?: string
}

export function ChatContainer({ documentContext }: ChatContainerProps) {
  const {
    messages,
    input,
    streaming,
    error,
    addMessage,
    updateLastAssistantMessage,
    finalizeLastAssistantMessage,
    editUserMessage,
    removeLastAssistantMessage,
    truncateAfterMessage,
    setInput,
    setStreaming,
    setError,
    clearError,
    clearMessages,
  } = useChatStore()

  const scrollRef = useRef<HTMLDivElement>(null)

  function isNearBottom(): boolean {
    const el = scrollRef.current
    if (!el) return true
    return el.scrollHeight - el.scrollTop - el.clientHeight < 100
  }

  function scrollToBottom() {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }

  useEffect(() => {
    const lastMessage = messages[messages.length - 1]
    const streamingJustStarted =
      lastMessage?.role === 'assistant' &&
      lastMessage.streaming === true &&
      lastMessage.content === ''

    if (isNearBottom() || lastMessage?.role === 'user' || streamingJustStarted) {
      scrollToBottom()
    }
  }, [messages])

  async function submitToAPI(contextMessages: ChatMessageType[]) {
    setStreaming(true)
    clearError()

    addMessage({
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      created_at: new Date().toISOString(),
      streaming: true,
    })

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: contextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          ...(documentContext ? { documentContext } : {}),
        }),
      })

      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`)
      }

      let fullContent = ''
      for await (const chunk of parseSSEStream(response)) {
        fullContent += chunk
        updateLastAssistantMessage(fullContent)
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err)
      const lower = raw.toLowerCase()
      let errorMessage: string
      if (lower.includes('401')) {
        errorMessage = 'auth: ' + raw
      } else if (lower.includes('429')) {
        errorMessage = 'rate-limit: ' + raw
      } else if (lower.includes('timeout')) {
        errorMessage = 'timeout: ' + raw
      } else if (lower.includes('fetch failed') || lower.includes('network')) {
        errorMessage = 'network: ' + raw
      } else {
        errorMessage = raw
      }
      setError(errorMessage)
    } finally {
      finalizeLastAssistantMessage()
      setStreaming(false)
    }
  }

  async function handleSubmit(overrideContent?: string) {
    const content = (overrideContent ?? input).trim()
    if (!content || streaming) return

    setInput('')

    const userMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    }
    // Build context before adding to store so the placeholder isn't included
    const contextMessages = [...messages, userMessage]
    addMessage(userMessage)

    await submitToAPI(contextMessages)
  }

  function handleSelectPrompt(prompt: string) {
    handleSubmit(prompt)
  }

  function handleRetry() {
    clearError()
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')
    if (lastUserMessage) {
      handleSubmit(lastUserMessage.content)
    }
  }

  function handleEdit(id: string, content: string) {
    // Update the message content and drop everything after it
    editUserMessage(id, content)
    truncateAfterMessage(id)

    // Build context from the (now-truncated + edited) store state
    const idx = messages.findIndex((m) => m.id === id)
    const contextMessages = messages
      .slice(0, idx + 1)
      .map((m) => (m.id === id ? { ...m, content } : m))

    submitToAPI(contextMessages)
  }

  function handleRegenerate() {
    // Remove the last assistant response and resubmit with the history up to the last user message
    const lastAssistantIdx = [...messages].findLastIndex((m) => m.role === 'assistant')
    if (lastAssistantIdx === -1) return

    const contextMessages = messages.slice(0, lastAssistantIdx)
    const lastUserMessage = [...contextMessages].reverse().find((m) => m.role === 'user')
    if (!lastUserMessage) return

    removeLastAssistantMessage()
    submitToAPI(contextMessages)
  }

  return (
    <div className="flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Nexus AI</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Powered by OpenRouter</p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg px-2 py-1.5 transition-colors"
            aria-label="Clear chat"
          >
            <LuTrash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.length === 0 ? (
          <WelcomeScreen onSelectPrompt={handleSelectPrompt} />
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onRegenerate={message.role === 'assistant' ? handleRegenerate : undefined}
              onEdit={message.role === 'user' ? handleEdit : undefined}
            />
          ))
        )}
        {error && (
          <ErrorMessage
            error={error}
            onRetry={handleRetry}
            onDismiss={clearError}
          />
        )}
      </div>

      <div className="px-4 pb-4">
        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          disabled={streaming}
        />
      </div>
    </div>
  )
}
