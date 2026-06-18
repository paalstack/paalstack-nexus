'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useProfile, useUpdateProfile, useDeleteAccount } from '@/lib/hooks/useAccount'
import { updateProfileSchema, type UpdateProfileInput } from '@/lib/schemas/account.schema'
import { FormInput } from '@/components/forms/FormInput'

export default function SettingsPage() {
  const { data: profile, isLoading } = useProfile()
  const updateProfile = useUpdateProfile()
  const deleteAccount = useDeleteAccount()

  const [deleteOpen, setDeleteOpen] = useState(false)

  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { full_name: '' },
  })

  useEffect(() => {
    form.setValue('full_name', profile?.full_name ?? '')
  }, [profile, form])

  async function onSubmit(values: UpdateProfileInput) {
    await updateProfile.mutateAsync(values)
  }

  async function handleDeleteAccount() {
    await deleteAccount.mutateAsync()
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Settings</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage your account and workspace preferences</p>
        </div>

        {/* Profile */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-5">Profile</h3>
          {isLoading ? (
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-10" />
                <Skeleton className="h-10 w-full rounded-lg" />
                <Skeleton className="h-3.5 w-48" />
              </div>
              <Skeleton className="h-9 w-28 rounded-lg mt-2" />
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormInput
                  name="full_name"
                  label="Full Name"
                  placeholder="Enter your full name"
                  disabled={updateProfile.isPending}
                  required
                />

                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      defaultValue={profile?.email ?? ''}
                      readOnly
                      disabled
                    />
                  </FormControl>
                  <FormDescription className='text-muted-foreground text-sm'>Email cannot be changed here.</FormDescription>
                </FormItem>

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={updateProfile.isPending}
                  >
                    {updateProfile.isPending ? 'Saving...' : 'Save changes'}
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </div>

        {/* Danger Zone */}
        {!isLoading && <div className="bg-card border border-destructive/30 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-destructive mb-2">Danger Zone</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Permanently delete your account and all associated data. This cannot be undone.
          </p>
          <DeleteDialog
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
            trigger={
              <button
                onClick={() => setDeleteOpen(true)}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-destructive/40 text-destructive hover:bg-destructive/10 transition-colors"
              >
                Delete Account
              </button>
            }
            title="Delete your account?"
            description="All your data — documents, tasks, workflows, and team memberships — will be permanently deleted. This action cannot be undone."
            entityName="account"
            onConfirm={handleDeleteAccount}
            isPending={deleteAccount.isPending}
          />
        </div>}
      </div>
    </PageWrapper>
  )
}
