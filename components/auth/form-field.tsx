"use client"

import * as React from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const fieldInputClass =
  "h-11 rounded-xl border-border/70 bg-background/50 px-3.5 text-sm placeholder:text-muted-foreground/60 focus-visible:border-brand/60 focus-visible:ring-brand/20 dark:bg-background/40"

type FieldProps = React.ComponentProps<"input"> & {
  id: string
  label: string
}

function FieldLabel({ id, label }: { id: string; label: string }) {
  return (
    <label htmlFor={id} className="text-[0.8rem] font-medium">
      {label}
    </label>
  )
}

function FormField({ id, label, className, ...props }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <FieldLabel id={id} label={label} />
      <Input id={id} className={cn(fieldInputClass, className)} {...props} />
    </div>
  )
}

function PasswordField({ id, label, className, ...props }: FieldProps) {
  const [visible, setVisible] = React.useState(false)

  return (
    <div className="space-y-1.5">
      <FieldLabel id={id} label={label} />
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          className={cn(fieldInputClass, "pr-11", className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-brand/25 focus-visible:outline-none"
        >
          {visible ? (
            <EyeOffIcon className="size-4" aria-hidden="true" />
          ) : (
            <EyeIcon className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}

export { FormField, PasswordField }
