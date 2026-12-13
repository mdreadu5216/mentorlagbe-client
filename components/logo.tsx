import Link from "next/link"

import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="MentorLagbe — home"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-foreground text-background shadow-sm transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
          <path
            d="M4 18V7.2c0-.9 1.1-1.3 1.7-.6l4.5 5.2c.4.5 1.2.5 1.6 0l4.5-5.2c.6-.7 1.7-.3 1.7.6V18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="18.4" cy="5.6" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="font-heading text-xl leading-none tracking-tight">
        Mentor<span className="text-brand">Lagbe</span>
      </span>
    </Link>
  )
}
