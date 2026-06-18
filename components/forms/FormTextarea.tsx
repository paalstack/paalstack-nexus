"use client"

import { useFormContext } from "react-hook-form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"

interface FormTextareaProps {
  name: string
  label?: string
  placeholder?: string
  description?: string
  rows?: number
  disabled?: boolean
  className?: string
  required?: boolean
}

export function FormTextarea({
  name,
  label,
  placeholder,
  description,
  rows = 3,
  disabled,
  className,
  required,
}: FormTextareaProps) {
  const form = useFormContext()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>
            <span className="flex items-center">
            {label}
            {required && <span className="text-destructive">*</span>}
            </span>
          </FormLabel>}
          <FormControl>
            <Textarea
              placeholder={placeholder}
              rows={rows}
              disabled={disabled}
              {...field}
              value={field.value ?? ""}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
