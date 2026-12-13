import { cn } from "@/lib/utils"
import type { ApprovalStatus, ApplicationStatus } from "@/lib/types"

const tones: Record<string, string> = {
  approved: "bg-brand/15 text-emerald-900 dark:text-emerald-200",
  accepted: "bg-brand/15 text-emerald-900 dark:text-emerald-200",
  pending: "bg-amber-500/15 text-amber-900 dark:text-amber-200",
  rejected: "bg-red-500/12 text-red-800 dark:text-red-300",
  Online: "bg-sky-500/12 text-sky-900 dark:text-sky-200",
  Offline: "bg-amber-500/15 text-amber-900 dark:text-amber-200",
  free: "bg-muted text-muted-foreground",
  pro: "bg-foreground text-background",
}

export function StatusBadge({
  value,
  className,
}: {
  value: ApprovalStatus | ApplicationStatus | "Online" | "Offline" | "free" | "pro"
  className?: string
}) {
  const label = value === "pro" ? "Pro" : value === "free" ? "Free" : value

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide uppercase",
        tones[value] ?? "bg-muted text-muted-foreground",
        className
      )}
    >
      {label}
    </span>
  )
}
