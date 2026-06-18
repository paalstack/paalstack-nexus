import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { inviteMemberSchema } from '@/lib/schemas/team.schema'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const teamId = req.nextUrl.searchParams.get('teamId')
  if (!teamId) {
    return NextResponse.json({ error: 'teamId query param is required' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('team_members')
    .select('*, profile:profiles!team_members_user_id_fkey(*)')
    .eq('team_id', teamId)
    .order('joined_at', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json() as unknown
  const parsed = inviteMemberSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Validation failed' },
      { status: 422 }
    )
  }

  // Look up profile by email
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id')
    .eq('email', parsed.data.email)
    .single()

  if (profileError || !profile) {
    return NextResponse.json(
      { error: 'No user found with that email address' },
      { status: 404 }
    )
  }

  const { data, error } = await supabase
    .from('team_members')
    .insert({
      team_id:    parsed.data.team_id,
      user_id:    profile.id,
      role:       parsed.data.role,
      invited_by: user.id,
    })
    .select('*, profile:profiles!team_members_user_id_fkey(*)')
    .single()

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'This user is already a team member' },
        { status: 409 }
      )
    }
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data, { status: 201 })
}
