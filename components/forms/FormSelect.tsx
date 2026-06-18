"use client"

import { useFormContext } from "react-hook-form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps {
  name: string
  label?: string
  placeholder?: string
  description?: string
  options: SelectOption[]
  disabled?: boolean
  className?: string
  required?: boolean
}

export function FormSelect({
  name,
  label,
  placeholder,
  description,
  options,
  disabled,
  className,
  required,
}: FormSelectProps) {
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
            <Select
            items={options}
            value={field.value}
            onValueChange={field.onChange}
            disabled={disabled}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
