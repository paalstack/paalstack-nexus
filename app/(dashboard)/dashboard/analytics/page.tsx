import { UsageChart } from "@/components/analytics/UsageChart";
import { ActivityChart } from "@/components/analytics/ActivityChart";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { StatCard } from "@/components/dashboard/StatCard";
import { LuFileText, LuSquareCheck, LuGitBranch, LuBot } from "react-icons/lu";

export default function AnalyticsPage() {
  const topActivities = [
    { label: "Document edits", value: 89, color: "bg-blue-500", blurColor: "bg-blue-500/70" },
    { label: "Task completions", value: 67, color: "bg-emerald-500", blurColor: "bg-emerald-500/70" },
    { label: "AI conversations", value: 148, color: "bg-cyan-500", blurColor: "bg-cyan-500/70" },
    { label: "Workflow runs", value: 43, color: "bg-violet-500", blurColor: "bg-violet-500/70" },
    { label: "Team invites", value: 5, color: "bg-orange-500", blurColor: "bg-orange-500/70" },
  ];
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
          <p className="text-muted-foreground text-sm mt-1">Workspace usage and activity insights</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Documents"
            value="24"
            icon={<LuFileText className="size-4" />}
            iconColor="text-blue-400"
            index={0}
          />
          <StatCard
            label="Completed Tasks"
            value="67"
            icon={<LuSquareCheck className="size-4" />}
            iconColor="text-emerald-400"
            index={1}
          />
          <StatCard
            label="Workflows Run"
            value="143"
            icon={<LuGitBranch className="size-4" />}
            iconColor="text-violet-400"
            index={2}
          />
          <StatCard
            label="AI Queries (7d)"
            value="148"
            icon={<LuBot className="size-4" />}
            iconColor="text-cyan-400"
            index={3}
          />
        </div>

        <UsageChart />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ActivityChart />
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Top Activities</h3>
            <div className="space-y-3">
              {topActivities.map(({ label, value, color, blurColor }) => {
                const max = 148;
                const pct = Math.round((value / max) * 100);
                return (
                  <div key={label}>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${blurColor}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
