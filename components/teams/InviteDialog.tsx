"use client"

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
import { FormSelect } from "@/components/forms/FormSelect"
import { Spinner } from "@/components/ui/spinner"
import { inviteMemberSchema, type InviteMemberInput } from "@/lib/schemas/team.schema"
import { useEffect } from "react"

interface InviteDialogProps {
  teamId: string
  trigger: React.ReactNode
  onSubmit: (data: InviteMemberInput) => Promise<void>
  isPending?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const ROLE_OPTIONS = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Admin" },
]

export function InviteDialog({
  teamId,
  trigger,
  onSubmit,
  isPending = false,
  open,
  onOpenChange,
}: InviteDialogProps) {
  const form = useForm<InviteMemberInput>({
    resolver: zodResolver(inviteMemberSchema) as any,
    defaultValues: { email: "", role: "member", team_id: teamId },
    mode: "onSubmit",
  })

  useEffect(() => {
    if (open) {
      form.reset();
    }
  }, [open, form])

  async function handleSubmit(data: InviteMemberInput) {
    await onSubmit(data)
    form.reset({ email: "", role: "member", team_id: teamId })
    onOpenChange?.(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<span />} nativeButton={false}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Invite Member</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormInput
              name="email"
              label="Email Address"
              placeholder="colleague@example.com"
              type="email"
              required
            />
            <FormSelect
              name="role"
              label="Role"
              options={ROLE_OPTIONS}
              required
            />

            <DialogFooter>
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    Sending...
                  </>
                ) : (
                  "Send Invitation"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
