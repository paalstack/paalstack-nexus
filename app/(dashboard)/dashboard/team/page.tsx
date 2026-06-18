'use client'

import { useState } from 'react'
import { LuUsers, LuPlus, LuShield, LuUser, LuTrash2, LuUserX, LuTriangleAlert, LuRefreshCw } from 'react-icons/lu'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { TeamDialog } from '@/components/teams/TeamDialog'
import { InviteDialog } from '@/components/teams/InviteDialog'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { TeamSkeleton } from '@/components/loaders/TeamSkeleton'
import { EmptyTeams } from '@/components/empty/EmptyTeams'
import { QueryErrorBoundary } from '@/components/QueryErrorBoundary'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useTeams, useTeamMembers } from '@/lib/hooks/useTeams'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import type { TeamMember } from '@/types'
import type { CreateTeamInput, InviteMemberInput } from '@/lib/schemas/team.schema'
import { Skeleton } from '@/components/ui/skeleton'

const roleColors: Record<string, string> = {
  owner: 'bg-amber-500/10 text-amber-400',
  admin: 'bg-blue-500/10 text-blue-400',
  member: 'bg-muted text-muted-foreground',
}

function MemberRow({
  member,
  onRemove,
  isRemoving,
}: {
  member: TeamMember
  onRemove: (id: string) => void
  isRemoving: boolean
}) {
  const initials = member.profile?.full_name?.charAt(0) ?? member.profile?.email?.charAt(0) ?? '?'

  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted/30 transition-colors group">
      <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
        {member.profile?.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.profile.avatar_url}
            alt={member.profile.full_name ?? ''}
            className="w-9 h-9 rounded-full object-cover"
          />
        ) : (
          <span className="text-sm font-bold text-primary uppercase">{initials}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">
          {member.profile?.full_name ?? 'Unknown'}
        </p>
        <p className="text-xs text-muted-foreground">{member.profile?.email}</p>
      </div>
      <Badge
        variant="outline"
        className={cn(
          'text-[10px] font-bold uppercase tracking-wide',
          roleColors[member.role]
        )}
      >
        {member.role}
      </Badge>
      {member.role !== 'owner' && (
        <DeleteDialog
          trigger={
            <button
              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
              aria-label="Remove member"
            >
              <LuTrash2 className="w-3.5 h-3.5" />
            </button>
          }
          entityName="member"
          onConfirm={() => onRemove(member.id)}
          isPending={isRemoving}
        />
      )}
    </div>
  )
}

function EmptyMembers({ onInvite }: { onInvite: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
        <LuUserX className="w-5 h-5 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">No members yet</p>
        <p className="text-xs text-muted-foreground">Invite colleagues to collaborate on this team.</p>
      </div>
      <Button size="sm" variant="outline" onClick={onInvite} className="gap-1.5">
        <LuPlus className="w-3.5 h-3.5" />
        Invite Member
      </Button>
    </div>
  )
}

function MembersError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
      <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
        <LuTriangleAlert className="w-5 h-5 text-destructive" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">Failed to load members</p>
        <p className="text-xs text-muted-foreground">{message}</p>
      </div>
      <Button size="sm" variant="outline" onClick={onRetry} className="gap-1.5">
        <LuRefreshCw className="w-3.5 h-3.5" />
        Retry
      </Button>
    </div>
  )
}

function TeamMembersList({ teamId }: { teamId: string }) {
  const { members, isLoading, error, inviteMember, isInviting, removeMember, isRemoving, refetch } =
    useTeamMembers(teamId)
  const [inviteOpen, setInviteOpen] = useState(false)

  async function handleInvite(data: InviteMemberInput) {
    await inviteMember(data)
    setInviteOpen(false)
  }

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <LuUsers className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">
            Members {!isLoading && !error && `(${members.length})`}
          </h3>
        </div>
        <InviteDialog
          teamId={teamId}
          trigger={
            <Button size="sm" variant="outline">
              <LuPlus className="w-3.5 h-3.5" />
              Invite
            </Button>
          }
          onSubmit={handleInvite}
          isPending={isInviting}
          open={inviteOpen}
          onOpenChange={setInviteOpen}
        />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <MembersError
          message={error instanceof Error ? error.message : 'Something went wrong'}
          onRetry={() => void refetch()}
        />
      ) : members.length === 0 ? (
        <EmptyMembers onInvite={() => setInviteOpen(true)} />
      ) : (
        <div className="space-y-1">
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              onRemove={removeMember}
              isRemoving={isRemoving}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function TeamsContent() {
  const [createOpen, setCreateOpen] = useState(false)
  const { teams, isLoading, createTeam, isCreating, deleteTeam, isDeleting } = useTeams()

  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null)
  const activeTeam = teams.find((t) => t.id === selectedTeamId) ?? teams[0]

  async function handleCreateTeam(data: CreateTeamInput) {
    const team = await createTeam(data)
    setSelectedTeamId(team.id)
    setCreateOpen(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Team</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {teams.length} {teams.length === 1 ? 'team' : 'teams'} in your workspace
          </p>
        </div>
        <TeamDialog
          trigger={
            <Button className="gap-2">
              <LuPlus className="w-4 h-4" />
              New Team
            </Button>
          }
          onSubmit={handleCreateTeam}
          isPending={isCreating}
          open={createOpen}
          onOpenChange={setCreateOpen}
        />
      </div>

      {isLoading ? (
        <TeamSkeleton />
      ) : teams.length === 0 ? (
        <EmptyTeams onCreateTeam={() => setCreateOpen(true)} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            {/* Team selector */}
            {teams.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {teams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setSelectedTeamId(team.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                      activeTeam?.id === team.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    {team.name}
                  </button>
                ))}
              </div>
            )}

            {activeTeam && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{activeTeam.name}</h3>
                  <DeleteDialog
                    trigger={
                      <Button variant="destructive" size="sm" className="gap-1.5">
                        <LuTrash2 className="w-3.5 h-3.5" />
                        Delete Team
                      </Button>
                    }
                    entityName="team"
                    description={`Are you sure you want to delete "${activeTeam.name}"? All team data will be lost.`}
                    onConfirm={() => deleteTeam(activeTeam.id)}
                    isPending={isDeleting}
                  />
                </div>
                <TeamMembersList teamId={activeTeam.id} />
              </>
            )}
          </div>

          <div>
            <RecentActivity />
          </div>
        </div>
      )}
    </div>
  )
}

export default function TeamPage() {
  return (
    <PageWrapper>
      <QueryErrorBoundary>
        <TeamsContent />
      </QueryErrorBoundary>
    </PageWrapper>
  )
}
