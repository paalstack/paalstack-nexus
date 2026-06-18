import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/supabase/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createTeamSchema } from '@/lib/schemas/team.schema'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('teams')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const { supabase, user, error: authError } = await requireAuth()
  if (!user) {
    return NextResponse.json(
      { error: authError ?? 'Unauthorized' },
      { status: authError === 'Unauthorized' ? 401 : 500 }
    )
  }

  const body = await req.json() as unknown
  const parsed = createTeamSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Validation failed' },
      { status: 422 }
    )
  }

  const { data, error } = await supabase
    .from('teams')
    .insert({ name: parsed.data.name, owner_id: user.id })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
