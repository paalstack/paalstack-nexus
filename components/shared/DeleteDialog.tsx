"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Spinner } from "@/components/ui/spinner"
import { MouseEvent, MouseEventHandler } from "react"
import { Button } from "../ui/button"

interface DeleteDialogProps {
  trigger: React.ReactNode
  title?: string
  description?: string
  entityName?: string
  onConfirm: () => void | Promise<void>
  isPending?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function DeleteDialog({
  trigger,
  title,
  description,
  entityName = "item",
  onConfirm,
  isPending = false,
  open,
  onOpenChange,
}: DeleteDialogProps) {
  const handleConfirm = async () => {
    await onConfirm()
    onOpenChange?.(false)
  }
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger render={<span />} nativeButton={false}>
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogContent onClick={(e) => e.stopPropagation()}>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {title ?? `Delete ${entityName}`}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description ??
              `Are you sure you want to delete this ${entityName}? This action cannot be undone.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Deleting...
              </>
            ) : (
              `Delete ${entityName}`
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
