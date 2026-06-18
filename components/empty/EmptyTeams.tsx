import { LuUsers, LuPlus } from 'react-icons/lu'
import { Button } from '@/components/ui/button'

interface EmptyTeamsProps {
  onCreateTeam?: () => void
}

export function EmptyTeams({ onCreateTeam }: EmptyTeamsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
        <LuUsers className="w-7 h-7 text-muted-foreground" />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold text-foreground">No teams yet</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Create a team to collaborate with colleagues on tasks, documents, and workflows.
        </p>
      </div>
      {onCreateTeam && (
        <Button onClick={onCreateTeam} className="gap-2">
          <LuPlus className="w-4 h-4" />
          Create Team
        </Button>
      )}
    </div>
  )
}
