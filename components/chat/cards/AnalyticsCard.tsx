'use client'

import { LuTrendingUp, LuTrendingDown } from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface AnalyticsCardProps {
  metric: string
  value: string | number
  change?: number
  period?: string
}

export function AnalyticsCard({ metric, value, change, period }: AnalyticsCardProps) {
  const isPositive = change !== undefined && change >= 0
  const hasChange = change !== undefined

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{metric}</p>

      <p className="text-2xl font-bold text-foreground mt-1 tabular-nums">{value}</p>

      {(hasChange || period) && (
        <div className="flex items-center gap-2 mt-1.5">
          {hasChange && (
            <span
              className={cn(
                'flex items-center gap-0.5 text-xs font-medium',
                isPositive ? 'text-green-500' : 'text-red-500',
              )}
            >
              {isPositive ? (
                <LuTrendingUp className="w-3.5 h-3.5" />
              ) : (
                <LuTrendingDown className="w-3.5 h-3.5" />
              )}
              {isPositive ? '+' : ''}{change}%
            </span>
          )}
          {period && (
            <span className="text-xs text-muted-foreground">{period}</span>
          )}
        </div>
      )}
    </div>
  )
}
