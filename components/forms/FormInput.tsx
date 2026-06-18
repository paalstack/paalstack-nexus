"use client"

import { useFormContext } from "react-hook-form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

interface FormInputProps {
  name: string
  label?: string
  placeholder?: string
  description?: string
  type?: string
  disabled?: boolean
  className?: string
  required?: boolean
}

export function FormInput({
  name,
  label,
  placeholder,
  description,
  type = "text",
  disabled,
  className,
  required,
}: FormInputProps) {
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
            <Input
              type={type}
              placeholder={placeholder}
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
