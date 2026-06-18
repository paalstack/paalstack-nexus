'use client'

import { cn } from '@/lib/utils'
import type { TeamMember } from '@/types'

interface MemberCardProps {
  name: string
  email?: string
  role: TeamMember['role']
  avatarUrl?: string
  onClick?: () => void
}

const ROLE_STYLES: Record<TeamMember['role'], { label: string; className: string }> = {
  owner:  { label: 'Owner',  className: 'bg-purple-500/15 text-purple-500' },
  admin:  { label: 'Admin',  className: 'bg-blue-500/15 text-blue-500' },
  member: { label: 'Member', className: 'bg-secondary text-secondary-foreground' },
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function MemberCard({ name, email, role, avatarUrl, onClick }: MemberCardProps) {
  const roleConfig = ROLE_STYLES[role]

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left bg-card border border-border rounded-xl p-4',
        'hover:border-primary/50 transition-colors cursor-pointer',
        'flex items-center gap-3',
      )}
    >
      {/* Avatar */}
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={name}
          className="w-9 h-9 rounded-full object-cover shrink-0"
        />
      ) : (
        <span className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0 text-xs font-semibold text-primary">
          {getInitials(name)}
        </span>
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{name}</p>
        {email && (
          <p className="text-xs text-muted-foreground truncate">{email}</p>
        )}
      </div>

      <span className={cn('shrink-0 text-xs px-2 py-0.5 rounded-full font-medium', roleConfig.className)}>
        {roleConfig.label}
      </span>
    </button>
  )
}
