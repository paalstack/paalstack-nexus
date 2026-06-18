'use client'

import { motion } from 'framer-motion'
import { formatDistanceToNow } from '@/lib/utils/formatting'
import { cn } from '@/lib/utils'

export interface ActivityItem {
  id: string
  action: string
  entity_type: string
  metadata: Record<string, unknown>
  created_at: string
}

const entityColors: Record<string, string> = {
  document: 'bg-blue-500/20 text-blue-400',
  task: 'bg-emerald-500/20 text-emerald-400',
  workflow: 'bg-violet-500/20 text-violet-400',
  message: 'bg-cyan-500/20 text-cyan-400',
  team: 'bg-orange-500/20 text-orange-400',
  profile: 'bg-pink-500/20 text-pink-400',
}

const entityLabels: Record<string, string> = {
  document: 'Doc',
  task: 'Task',
  workflow: 'Flow',
  message: 'Chat',
  team: 'Team',
  profile: 'User',
}

interface RecentActivityProps {
  items?: ActivityItem[]
}

const mockItems: ActivityItem[] = [
  { id: '1', action: 'Created document', entity_type: 'document', metadata: { title: 'Q3 Planning Notes' }, created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: '2', action: 'Updated task', entity_type: 'task', metadata: { title: 'API integration' }, created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: '3', action: 'Built workflow', entity_type: 'workflow', metadata: { name: 'Email Automation' }, created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: '4', action: 'AI conversation', entity_type: 'message', metadata: {}, created_at: new Date(Date.now() - 1000 * 60 * 240).toISOString() },
  { id: '5', action: 'Invited team member', entity_type: 'team', metadata: {}, created_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString() },
]

export function RecentActivity({ items = mockItems }: RecentActivityProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Recent Activity</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.25 }}
            className="flex items-center gap-3"
          >
            <span
              className={cn(
                'shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wide',
                entityColors[item.entity_type] ?? 'bg-muted text-muted-foreground'
              )}
            >
              {entityLabels[item.entity_type] ?? item.entity_type}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{item.action}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatDistanceToNow(new Date(item.created_at))}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
