export const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1'
export const OPENROUTER_MODEL = 'openai/gpt-oss-20b:free'

export interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface OpenRouterRequestBody {
  model: string
  messages: OpenRouterMessage[]
  stream: boolean
  max_tokens?: number
  temperature?: number
}

export function buildOpenRouterRequest(
  messages: OpenRouterMessage[],
  systemPrompt?: string
): OpenRouterRequestBody {
  const allMessages: OpenRouterMessage[] = systemPrompt
    ? [{ role: 'system', content: systemPrompt }, ...messages]
    : messages

  return {
    model: OPENROUTER_MODEL,
    messages: allMessages,
    stream: true,
    max_tokens: 2048,
    temperature: 0.7,
  }
}
