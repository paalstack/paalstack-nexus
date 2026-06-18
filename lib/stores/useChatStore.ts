import { create } from 'zustand'
import type { ChatMessage } from '@/types'

interface ChatStore {
  messages: ChatMessage[]
  input: string
  streaming: boolean
  error: string | null
  addMessage: (message: ChatMessage) => void
  updateLastAssistantMessage: (content: string) => void
  finalizeLastAssistantMessage: () => void
  editUserMessage: (id: string, content: string) => void
  removeLastAssistantMessage: () => void
  truncateAfterMessage: (id: string) => void
  setInput: (input: string) => void
  setStreaming: (streaming: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
  clearMessages: () => void
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  input: '',
  streaming: false,
  error: null,
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  updateLastAssistantMessage: (content) =>
    set((state) => {
      const messages = [...state.messages]
      const lastIdx = messages.findLastIndex((m) => m.role === 'assistant')
      if (lastIdx !== -1) {
        messages[lastIdx] = { ...messages[lastIdx], content }
      }
      return { messages }
    }),
  finalizeLastAssistantMessage: () =>
    set((state) => {
      const messages = [...state.messages]
      const lastIdx = messages.findLastIndex((m) => m.role === 'assistant')
      if (lastIdx !== -1) {
        messages[lastIdx] = { ...messages[lastIdx], streaming: false }
      }
      return { messages }
    }),
  editUserMessage: (id, content) =>
    set((state) => {
      const messages = state.messages.map((m) =>
        m.id === id && m.role === 'user' ? { ...m, content } : m
      )
      return { messages }
    }),
  removeLastAssistantMessage: () =>
    set((state) => {
      const messages = [...state.messages]
      const lastIdx = messages.findLastIndex((m) => m.role === 'assistant')
      if (lastIdx !== -1) messages.splice(lastIdx, 1)
      return { messages }
    }),
  truncateAfterMessage: (id) =>
    set((state) => {
      const idx = state.messages.findIndex((m) => m.id === id)
      if (idx === -1) return state
      return { messages: state.messages.slice(0, idx + 1) }
    }),
  setInput: (input) => set({ input }),
  setStreaming: (streaming) => set({ streaming }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
  clearMessages: () => set({ messages: [] }),
}))
