'use client'

import { motion } from 'framer-motion'
import { LuArrowDown, LuArrowUp } from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string | number
  delta?: string
  deltaPositive?: boolean
  icon: React.ReactNode
  iconColor?: string
  index?: number
}

export function StatCard({
  label,
  value,
  delta,
  deltaPositive = true,
  icon,
  iconColor = 'text-primary',
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className={cn('w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center', iconColor)}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        {delta && (
          <p
            className={cn(
              'text-xs font-medium mt-1',
              deltaPositive ? 'text-emerald-500' : 'text-destructive'
            )}
          >
            <span className="inline-flex items-center gap-0.5">
              {deltaPositive ? (
                <LuArrowUp className="size-3" aria-hidden />
              ) : (
                <LuArrowDown className="size-3" aria-hidden />
              )}
              {delta} from last week
            </span>
          </p>
        )}
      </div>
    </motion.div>
  )
}
