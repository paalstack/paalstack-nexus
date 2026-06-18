'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const data = [
  { date: 'Jun 11', documents: 3, tasks: 8, queries: 22 },
  { date: 'Jun 12', documents: 5, tasks: 12, queries: 31 },
  { date: 'Jun 13', documents: 2, tasks: 6, queries: 18 },
  { date: 'Jun 14', documents: 7, tasks: 15, queries: 42 },
  { date: 'Jun 15', documents: 4, tasks: 9, queries: 28 },
  { date: 'Jun 16', documents: 6, tasks: 11, queries: 35 },
  { date: 'Jun 17', documents: 8, tasks: 18, queries: 48 },
]

export function UsageChart() {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-semibold text-foreground mb-1">Usage Over Time</h3>
      <p className="text-xs text-muted-foreground mb-4">Last 7 days</p>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.20 0.025 258 / 40%)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: 'oklch(0.58 0.04 256)' }}
            axisLine={{ stroke: 'oklch(0.20 0.025 258 / 40%)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'oklch(0.58 0.04 256)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'oklch(0.11 0.020 252)',
              border: '1px solid oklch(0.20 0.025 258 / 70%)',
              borderRadius: '0.625rem',
              fontSize: 12,
            }}
            itemStyle={{ color: 'oklch(0.96 0.008 250)' }}
            labelStyle={{ color: 'oklch(0.96 0.008 250)', fontWeight: 600 }}
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
          <Line type="monotone" dataKey="documents" stroke="#3b82f6" strokeWidth={2} dot={false} name="Documents" />
          <Line type="monotone" dataKey="tasks" stroke="#10b981" strokeWidth={2} dot={false} name="Tasks" />
          <Line type="monotone" dataKey="queries" stroke="#06b6d4" strokeWidth={2} dot={false} name="AI Queries" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
