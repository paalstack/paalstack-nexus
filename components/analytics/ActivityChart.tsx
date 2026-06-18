'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

const data = [
  { hour: '8am', activity: 4 },
  { hour: '9am', activity: 12 },
  { hour: '10am', activity: 18 },
  { hour: '11am', activity: 25 },
  { hour: '12pm', activity: 8 },
  { hour: '1pm', activity: 15 },
  { hour: '2pm', activity: 30 },
  { hour: '3pm', activity: 22 },
  { hour: '4pm', activity: 17 },
  { hour: '5pm', activity: 9 },
  { hour: '6pm', activity: 5 },
]

const maxVal = Math.max(...data.map((d) => d.activity))

export function ActivityChart() {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-semibold text-foreground mb-1">Activity Heatmap</h3>
      <p className="text-xs text-muted-foreground mb-4">Today by hour</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.20 0.025 258 / 40%)" vertical={false} />
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 11, fill: 'oklch(0.58 0.04 256)' }}
            axisLine={false}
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
            cursor={{ fill: 'oklch(0.20 0.025 258 / 40%)' }}
          />
          <Bar dataKey="activity" radius={[4, 4, 0, 0]} name="Actions">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={`oklch(${0.40 + (entry.activity / maxVal) * 0.32} 0.22 264)`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
