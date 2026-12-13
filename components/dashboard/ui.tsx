import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-5",
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "brand",
}: {
  label: string
  value: React.ReactNode
  hint?: string
  icon: LucideIcon
  tone?: "brand" | "amber" | "sky" | "slate"
}) {
  const tones = {
    brand: "bg-brand/12 text-brand",
    amber: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
    sky: "bg-sky-500/12 text-sky-700 dark:text-sky-300",
    slate: "bg-slate-500/12 text-slate-700 dark:text-slate-300",
  }

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          {label}
        </p>
        <span className={cn("grid size-8 place-items-center rounded-lg", tones[tone])}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl leading-none">{value}</p>
      {hint ? <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center">
      <p className="font-heading text-xl">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  )
}

export function DataState({
  loading,
  error,
  onRetry,
  rows = 3,
}: {
  loading: boolean
  error: string | null
  onRetry?: () => void
  rows?: number
}) {
  if (loading) {
    return (
      <div className="space-y-3" aria-busy="true">
        <span className="sr-only">Loading…</span>
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="h-16 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/8 p-4 text-sm">
        <p className="font-medium text-destructive">{error}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 text-xs font-medium text-foreground underline underline-offset-4"
          >
            Try again
          </button>
        ) : null}
      </div>
    )
  }

  return null
}
