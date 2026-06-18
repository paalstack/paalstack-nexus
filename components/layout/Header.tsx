'use client'

import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { LuSun, LuMoon } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import { startTransition, useEffect, useState } from 'react'

const routeLabels: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/assistant': 'AI Assistant',
  '/dashboard/documents': 'Documents',
  '/dashboard/tasks': 'Tasks',
  '/dashboard/workflows': 'Workflows',
  '/dashboard/team': 'Team',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/settings': 'Settings',
}

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/dashboard/documents/')) return 'Document Editor'
  return routeLabels[pathname] ?? 'Nexus'
}

export function Header() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const title = getPageTitle(pathname);

  const [mounted, setMounted] = useState(false)

  useEffect(() => { startTransition(() => setMounted(true)) }, [])

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Nexus</span>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium text-foreground">{title}</span>
      </div>

      <div className="flex items-center gap-3">
       {mounted ? <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={cn(
            'w-8 h-8 rounded-lg flex items-center justify-center',
            'text-muted-foreground hover:text-foreground hover:bg-muted/50',
            'transition-colors duration-150'
          )}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <LuSun className="w-4 h-4" /> : <LuMoon className="w-4 h-4" />}
        </button>: <LuSun className="w-4 h-4" /> }
      </div>
    </header>
  )
}
