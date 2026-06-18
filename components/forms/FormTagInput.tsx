"use client"

import { useState, KeyboardEvent } from "react"
import { useFormContext } from "react-hook-form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { LuX } from "react-icons/lu"

interface FormTagInputProps {
  name: string
  label?: string
  placeholder?: string
  description?: string
  disabled?: boolean
  className?: string
  required?: boolean
}

export function FormTagInput({
  name,
  label,
  placeholder = "Add tag and press Enter",
  description,
  disabled,
  className,
  required,
}: FormTagInputProps) {
  const [inputValue, setInputValue] = useState("")
  const form = useFormContext()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const tags: string[] = field.value ?? []

        function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()
            const tag = inputValue.trim().toLowerCase()
            if (tag && !tags.includes(tag)) {
              field.onChange([...tags, tag])
            }
            setInputValue("")
          }
          if (e.key === "Backspace" && !inputValue && tags.length > 0) {
            field.onChange(tags.slice(0, -1))
          }
        }

        return (
          <FormItem className={className}>
            {label && <FormLabel>
              <span className="flex items-center">
              {label}
              {required && <span className="text-destructive">*</span>}
              </span>
            </FormLabel>}
            <FormControl>
              <div className="flex flex-wrap gap-1.5 rounded-md border border-input bg-transparent p-2 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1 pr-1">
                    {tag}
                    {!disabled && (
                      <button
                        type="button"
                        onClick={() =>
                          field.onChange(tags.filter((t) => t !== tag))
                        }
                        className="rounded hover:bg-muted/60"
                      >
                        <LuX className="h-3 w-3" />
                      </button>
                    )}
                  </Badge>
                ))}
                <input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={tags.length === 0 ? placeholder : ""}
                  disabled={disabled}
                  className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
