import { LuFileText, LuSquareCheck, LuGitBranch, LuBot } from 'react-icons/lu'
import { StatCard } from '@/components/dashboard/StatCard'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { PageWrapper } from '@/components/layout/PageWrapper'

export default function DashboardPage() {
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Overview</h2>
          <p className="text-muted-foreground text-sm mt-1">Your workspace at a glance</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Documents"
            value="24"
            delta="3 new"
            deltaPositive
            icon={<LuFileText className="size-4" />}
            iconColor="text-blue-400"
            index={0}
          />
          <StatCard
            label="Open Tasks"
            value="12"
            delta="5 completed"
            deltaPositive
            icon={<LuSquareCheck className="size-4" />}
            iconColor="text-emerald-400"
            index={1}
          />
          <StatCard
            label="Workflows"
            value="7"
            delta="1 new"
            deltaPositive
            icon={<LuGitBranch className="size-4" />}
            iconColor="text-violet-400"
            index={2}
          />
          <StatCard
            label="AI Queries"
            value="148"
            delta="32 more"
            deltaPositive
            icon={<LuBot className="size-4" />}
            iconColor="text-cyan-400"
            index={3}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'New Document', href: '/dashboard/documents', color: 'text-blue-400' },
                { label: 'New Task', href: '/dashboard/tasks', color: 'text-emerald-400' },
                { label: 'Ask AI', href: '/dashboard/assistant', color: 'text-cyan-400' },
                { label: 'New Workflow', href: '/dashboard/workflows', color: 'text-violet-400' },
              ].map(({ label, href, color }) => (
                <a
                  key={href}
                  href={href}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-muted/50 transition-colors text-sm text-foreground/80 hover:text-foreground group"
                >
                  <span className={`text-xs font-bold ${color}`}>→</span>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
