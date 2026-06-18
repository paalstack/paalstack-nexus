'use client'

import { useState } from 'react'
import { LuLoader, LuPlus } from 'react-icons/lu'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { WorkflowCanvas } from '@/components/workflows/WorkflowCanvas'
import { WorkflowDialog } from '@/components/workflows/WorkflowDialog'
import { WorkflowItem } from '@/components/workflows/WorkflowItem'
import { WorkflowSkeleton } from '@/components/loaders/WorkflowSkeleton'
import { EmptyWorkflows } from '@/components/empty/EmptyWorkflows'
import { QueryErrorBoundary } from '@/components/QueryErrorBoundary'
import { Button } from '@/components/ui/button'
import { useWorkflows, useDeleteWorkflow } from '@/lib/hooks/useWorkflows'
import type { Workflow } from '@/types'
import { Spinner } from '@/components/ui/spinner'
import { Skeleton } from '@/components/ui/skeleton'

function WorkflowsContent() {
  const { workflows, isLoading, saveWorkflow, updateWorkflow, createWorkflow, isCreating, isUpdating } = useWorkflows()
  const deleteWorkflowMutation = useDeleteWorkflow()

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [pendingNodes, setPendingNodes] = useState<unknown[]>([])
  const [pendingEdges, setPendingEdges] = useState<unknown[]>([])

  const activeWorkflow: Workflow | undefined =
    workflows.find((w) => w.id === selectedId) ?? workflows[0]

  function handleCanvasSaveRequest(nodes: unknown[], edges: unknown[]) {
    setPendingNodes(nodes)
    setPendingEdges(edges)
  }

  async function handleSaveConfirm(params: { name?: string; description?: string; nodes?: unknown[]; edges?: unknown[] }) {
    const { name, description, nodes, edges } = params;
    const localName = name ?? activeWorkflow?.name;
    const localDescription = description ?? activeWorkflow?.description ?? '';
    const localNodes = nodes ?? pendingNodes;
    const localEdges = edges ?? pendingEdges;
    
    await saveWorkflow({
      id: selectedId ?? activeWorkflow?.id,
      name: localName,
      description: localDescription,
      nodes: localNodes,
      edges: localEdges,
    })
  }

  async function handleCreateWorkflow({ name, description }: { name: string; description?: string }) {
    const newWorkflow = await saveWorkflow({ nodes: [], edges: [], name, description });
    setSelectedId(newWorkflow.id);
  }

  return (
    <div className="max-w-full h-full flex flex-col gap-4" style={{ height: 'calc(100vh - 7rem)' }}>
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Workflow Builder</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Build visual automations — drag, connect, and save
          </p>
        </div>
      </div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Workflow list sidebar */}
        <div className="w-64 shrink-0 flex flex-col gap-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Workflows
            </span>
            <WorkflowDialog
              key="create"
              open={createDialogOpen}
              onOpenChange={setCreateDialogOpen}
              trigger={
                <Button size="icon-sm" variant="ghost" aria-label="Create new workflow">
                  <LuPlus />
                </Button>
              }
              title="Create Workflow"
              onSubmit={handleCreateWorkflow}
              isPending={isCreating}
            />
          </div>

          {isLoading ? (
            <WorkflowSkeleton />
          ) : workflows.length === 0 ? (
            <EmptyWorkflows />
          ) : (
            <div className="space-y-1 overflow-y-auto flex-1">
              {workflows.map((wf) => (
                <WorkflowItem
                  key={wf.id}
                  workflow={wf}
                  isActive={activeWorkflow?.id === wf.id}
                  onClick={() =>{ setSelectedId(wf.id)}}
                  onDelete={() => deleteWorkflowMutation.mutateAsync(wf.id)}
                  isDeletePending={deleteWorkflowMutation.isPending}
                  onEdit={async (data) => {
                    await updateWorkflow({
                      id: wf.id,
                      data: {
                        nodes: wf.nodes,
                        edges: wf.edges,
                        name: data.name,
                        description: data.description,
                      },
                    })
                  }}
                  isEditPending={isUpdating}
                />
              ))}
            </div>
          )}
        </div>

        {/* Canvas */}
        <div className="flex-1 min-w-0 min-h-0">
          {isLoading ? <Skeleton className="w-full h-full mx-auto my-auto rounded-xl border border-border" /> : <WorkflowCanvas
            key={activeWorkflow?.id ?? 'new'}
            initialNodesData={activeWorkflow?.nodes as never[] | undefined}
            initialEdgesData={activeWorkflow?.edges as never[] | undefined}
            onSave={async (nodes, edges) => {
              if (activeWorkflow) {
                handleCanvasSaveRequest(nodes, edges);
                await saveWorkflow({
                  id: selectedId ?? activeWorkflow.id,
                  nodes,
                  edges,
                });
              } else {
                setSaveDialogOpen(true)
                setPendingNodes(nodes)
                setPendingEdges(edges)
              }
            }}
          />}
        </div>
      </div>

      {/* Save dialog */}
      <WorkflowDialog
        key="save"
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        onSubmit={handleSaveConfirm}
        isPending={isCreating}
        title="Create Workflow"
      />
    </div>
  )
}

export default function WorkflowsPage() {
  return (
    <PageWrapper className="h-full">
      <QueryErrorBoundary>
        <WorkflowsContent />
      </QueryErrorBoundary>
    </PageWrapper>
  )
}
