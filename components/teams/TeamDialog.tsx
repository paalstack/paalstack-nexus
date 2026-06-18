"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/forms/FormInput";
import { Spinner } from "@/components/ui/spinner";
import { createTeamSchema, type CreateTeamInput } from "@/lib/schemas/team.schema";
import { useEffect } from "react";

interface TeamDialogProps {
  trigger: React.ReactNode;
  onSubmit: (data: CreateTeamInput) => Promise<void>;
  isPending?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function TeamDialog({ trigger, onSubmit, isPending = false, open, onOpenChange }: TeamDialogProps) {
  const form = useForm<CreateTeamInput>({
    resolver: zodResolver(createTeamSchema),
    defaultValues: { name: "" },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (open) {
      form.reset();
    }
  }, [open, form]);

  async function handleSubmit(data: CreateTeamInput) {
    await onSubmit(data);
    form.reset();
    onOpenChange?.(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<span />} nativeButton={false}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Create Team</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormInput name="name" label="Team Name" placeholder="e.g. Engineering, Marketing, etc." required />

            <DialogFooter>
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    Creating...
                  </>
                ) : (
                  "Create Team"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
