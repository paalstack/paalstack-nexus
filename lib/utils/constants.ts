export const APP_NAME = 'PaalStack Nexus'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

export const TASK_STATUSES = ['todo', 'in_progress', 'review', 'done'] as const
export const TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const

export const OPENROUTER_MODEL = 'nvidia/nemotron-3-ultra-550b-a55b:free'

export const MAX_DOCUMENT_TITLE_LENGTH = 200
export const MAX_TASK_TITLE_LENGTH = 200
export const MAX_WORKFLOW_NAME_LENGTH = 100

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/assistant', label: 'AI Assistant' },
  { href: '/dashboard/documents', label: 'Documents' },
  { href: '/dashboard/tasks', label: 'Tasks' },
  { href: '/dashboard/workflows', label: 'Workflows' },
  { href: '/dashboard/team', label: 'Team' },
  { href: '/dashboard/analytics', label: 'Analytics' },
  { href: '/dashboard/settings', label: 'Settings' },
] as const
