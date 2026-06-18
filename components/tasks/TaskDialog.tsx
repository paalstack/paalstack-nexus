"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { FormInput } from "@/components/forms/FormInput"
import { FormTextarea } from "@/components/forms/FormTextarea"
import { FormSelect } from "@/components/forms/FormSelect"
import { FormTagInput } from "@/components/forms/FormTagInput"
import { Spinner } from "@/components/ui/spinner"
import { createTaskSchema } from "@/lib/schemas/task.schema"
import type { CreateTaskInput } from "@/lib/schemas/task.schema"
import type { Task } from "@/types"

interface TaskDialogProps {
  trigger: React.ReactNode
  task?: Task
  defaultStatus?: Task["status"]
  onSubmit: (data: CreateTaskInput) => Promise<void>
  isPending?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
]

const STATUS_OPTIONS = [
  { value: "todo", label: "To Do" },
  { value: "in_progress", label: "In Progress" },
  { value: "review", label: "Review" },
  { value: "done", label: "Done" },
]

export function TaskDialog({
  trigger,
  task,
  defaultStatus = "todo",
  onSubmit,
  isPending = false,
  open,
  onOpenChange,
}: TaskDialogProps) {
  const isEditing = !!task

  const form = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? defaultStatus,
      priority: task?.priority ?? "medium",
      tags: task?.tags ?? [],
    },
  })

  useEffect(() => {
    if (task) {
      form.reset({
        title: task.title,
        description: task.description ?? "",
        status: task.status,
        priority: task.priority,
        tags: task.tags,
      })
    }
  }, [task, form])

  async function handleSubmit(data: CreateTaskInput) {
    await onSubmit(data)
    if (!isEditing) form.reset()
    onOpenChange?.(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<span />} nativeButton={false}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Task" : "Create Task"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormInput
              name="title"
              label="Title"
              placeholder="Task title"
              required
            />
            <FormTextarea
              name="description"
              label="Description"
              placeholder="Describe the task…"
              rows={3}
            />
            <div className="grid grid-cols-2 gap-3">
              <FormSelect
                name="status"
                label="Status"
                options={STATUS_OPTIONS}
                required
              />
              <FormSelect
                name="priority"
                label="Priority"
                options={PRIORITY_OPTIONS}
                required
              />
            </div>
            <FormTagInput
              name="tags"
              label="Tags"
              placeholder="Add tag and press Enter"
            />

            <DialogFooter>
              <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
                {isPending ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    {isEditing ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  isEditing ? "Update Task" : "Create Task"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
