'use client'

import { LuWifi, LuClock, LuShieldAlert, LuCircleAlert, LuRefreshCw, LuX } from 'react-icons/lu'
import { cn } from '@/lib/utils'

type ErrorType = 'network' | 'rate-limit' | 'auth' | 'timeout' | 'unknown'

interface ErrorMessageProps {
  error: string
  onRetry?: () => void
  onDismiss?: () => void
  className?: string
}

function detectErrorType(error: string): ErrorType {
  const lower = error.toLowerCase()
  if (lower.includes('network') || lower.includes('fetch') || lower.includes('connection')) {
    return 'network'
  }
  if (lower.includes('rate') || lower.includes('429') || lower.includes('quota')) {
    return 'rate-limit'
  }
  if (lower.includes('auth') || lower.includes('401') || lower.includes('403') || lower.includes('unauthorized')) {
    return 'auth'
  }
  if (lower.includes('timeout') || lower.includes('timed out')) {
    return 'timeout'
  }
  return 'unknown'
}

const errorConfig: Record<ErrorType, { icon: React.ReactNode; title: string; suggestion: string }> = {
  network: {
    icon: <LuWifi className="w-4 h-4" />,
    title: 'Network error',
    suggestion: 'Check your internet connection and try again.',
  },
  'rate-limit': {
    icon: <LuClock className="w-4 h-4" />,
    title: 'Rate limit reached',
    suggestion: 'Too many requests. Please wait a moment before trying again.',
  },
  auth: {
    icon: <LuShieldAlert className="w-4 h-4" />,
    title: 'Authentication error',
    suggestion: 'Your session may have expired. Try refreshing the page.',
  },
  timeout: {
    icon: <LuClock className="w-4 h-4" />,
    title: 'Request timed out',
    suggestion: 'The request took too long. Try a shorter message or retry.',
  },
  unknown: {
    icon: <LuCircleAlert className="w-4 h-4" />,
    title: 'Something went wrong',
    suggestion: 'An unexpected error occurred. Please try again.',
  },
}

export function ErrorMessage({ error, onRetry, onDismiss, className }: ErrorMessageProps) {
  const type = detectErrorType(error)
  const config = errorConfig[type]

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm',
        className
      )}
      role="alert"
    >
      <span className="text-destructive mt-0.5 shrink-0">{config.icon}</span>

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-destructive">{config.title}</p>
        <p className="text-muted-foreground mt-0.5">{config.suggestion}</p>
        {error && (
          <p className="text-xs text-muted-foreground/70 mt-1 font-mono truncate" title={error}>
            {error}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
          >
            <LuRefreshCw className="w-3 h-3" />
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            aria-label="Dismiss error"
          >
            <LuX className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}
