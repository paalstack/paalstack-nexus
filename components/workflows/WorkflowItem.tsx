"use client";

import { useState } from "react";
import { LuWorkflow, LuTrash2, LuPencil } from "react-icons/lu";
import { Badge } from "@/components/ui/badge";
import { DeleteDialog } from "@/components/shared/DeleteDialog";
import { cn } from "@/lib/utils";
import type { Workflow } from "@/types";
import { Button } from "../ui/button";
import { WorkflowDialog } from "./WorkflowDialog";

interface WorkflowItemProps {
  workflow: Workflow;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void | Promise<void>;
  isDeletePending?: boolean;
  onEdit: (data: { name: string; description?: string }) => Promise<void>;
  isEditPending?: boolean;
}

export function WorkflowItem({
  workflow,
  isActive,
  onClick,
  onDelete,
  isDeletePending = false,
  onEdit,
  isEditPending = false,
}: WorkflowItemProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  return (
    <div
      className={cn(
        "group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors",
        isActive ? "bg-primary/10 text-primary" : "hover:bg-muted/50 text-muted-foreground hover:text-foreground",
      )}
      onClick={onClick}
    >
      <LuWorkflow className="w-4 h-4 shrink-0" />
      <span className="flex-1 text-sm font-medium truncate">{workflow.name}</span>
      {workflow.is_active && (
        <Badge variant="default" className="h-4 text-[9px] px-1">
          Live
        </Badge>
      )}
      <WorkflowDialog
        trigger={
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              setEditDialogOpen(true);
            }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
            aria-label="Edit workflow"
          >
            <LuPencil className="w-3 h-3" />
          </Button>
        }
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        defaultName={workflow.name}
        defaultDescription={workflow.description ?? ""}
        onSubmit={onEdit}
        isPending={isEditPending}
        title="Edit Workflow"
      />
      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        trigger={
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              setDeleteDialogOpen(true);
            }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
            aria-label="Delete workflow"
          >
            <LuTrash2 className="w-3 h-3" />
          </Button>
        }
        entityName="workflow"
        onConfirm={onDelete}
        isPending={isDeletePending}
      />
    </div>
  );
}
