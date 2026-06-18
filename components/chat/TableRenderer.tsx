'use client'

import React from 'react'
import { cn } from '@/lib/utils'

type TableRendererProps = React.HTMLAttributes<HTMLTableElement>

export function TableRenderer({ className, children, ...props }: TableRendererProps) {
  return (
    <div className="overflow-x-auto my-4 rounded-lg border border-border">
      <table
        className={cn('w-full text-sm border-collapse', className)}
        {...props}
      >
        {children}
      </table>
    </div>
  )
}

export function TableHead({ className, children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className={cn('bg-muted text-muted-foreground sticky top-0', className)} {...props}>
      {children}
    </thead>
  )
}

export function TableBody({ className, children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn('[&>tr:nth-child(even)]:bg-muted/30', className)} {...props}>
      {children}
    </tbody>
  )
}

export function TableRow({ className, children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn('border-b border-border last:border-0 transition-colors hover:bg-muted/50', className)} {...props}>
      {children}
    </tr>
  )
}

export function TableHeader({ className, children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn('px-4 py-2.5 text-left font-semibold text-xs uppercase tracking-wide', className)}
      {...props}
    >
      {children}
    </th>
  )
}

export function TableCell({ className, children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-2.5 text-foreground', className)} {...props}>
      {children}
    </td>
  )
}
