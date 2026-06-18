import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { OPENROUTER_BASE_URL, buildOpenRouterRequest } from '@/lib/openrouter/client'
import type { OpenRouterMessage } from '@/lib/openrouter/client'
import { buildSystemPrompt } from './prompts'

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json() as {
    messages: OpenRouterMessage[]
    documentContext?: string
  }

  const { messages, documentContext } = body

  if (!messages || !Array.isArray(messages)) {
    return NextResponse.json({ error: 'Invalid messages' }, { status: 400 })
  }

  const isFirstMessage = messages.length === 1

  const systemPrompt = buildSystemPrompt({ isFirstMessage, documentContext })

  const requestBody = buildOpenRouterRequest(messages, systemPrompt)

  const upstreamResponse = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
      'X-Title': 'PaalStack Nexus',
    },
    body: JSON.stringify(requestBody),
  })

  if (!upstreamResponse.ok) {
    const error = await upstreamResponse.text()
    return NextResponse.json({ error: `OpenRouter error: ${error}` }, { status: upstreamResponse.status })
  }

  return new NextResponse(upstreamResponse.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
