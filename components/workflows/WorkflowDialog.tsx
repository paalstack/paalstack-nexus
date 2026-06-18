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
import { Spinner } from "@/components/ui/spinner"
import { z } from "zod"

const workflowNameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Workflow name is required")
    .max(100, "Name must not exceed 100 characters"),
  description: z.string().trim().max(500).optional(),
})

type WorkflowNameInput = z.infer<typeof workflowNameSchema>

interface WorkflowDialogProps {
  trigger?: React.ReactNode
  defaultName?: string
  defaultDescription?: string
  onSubmit: (data: WorkflowNameInput) => Promise<void>
  isPending?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title?: string
}

export function WorkflowDialog({
  trigger,
  defaultName = "",
  defaultDescription = "",
  onSubmit,
  isPending = false,
  open,
  onOpenChange,
  title = "Create Workflow",
}: WorkflowDialogProps) {
  const isNew = !defaultName;
  const form = useForm<WorkflowNameInput>({
    resolver: zodResolver(workflowNameSchema),
    defaultValues: { name: defaultName, description: defaultDescription },
  })

  useEffect(() => {
    form.reset({ name: defaultName, description: defaultDescription })
  }, [defaultName, defaultDescription, form])

  async function handleSubmit(data: WorkflowNameInput) {
    await onSubmit(data);
    form.reset();
    onOpenChange?.(false);
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      form.reset();
    }
    onOpenChange?.(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && (
        <DialogTrigger render={<span />} nativeButton={false}>
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-sm" onClick={(e) => e.stopPropagation()}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormInput
              name="name"
              label="Workflow Name"
              placeholder="e.g. Onboarding Flow"
            />
            <FormTextarea
              name="description"
              label="Description"
              placeholder="What does this workflow do?"
              rows={2}
            />

            <DialogFooter>
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    {isNew ? "Creating..." : "Updating..."}
                  </>
                ) : (
                  isNew ? "Create Workflow" : "Update Workflow"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
