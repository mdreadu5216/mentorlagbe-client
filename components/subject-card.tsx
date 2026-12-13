import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import type { Subject } from "@/lib/subjects"

function SubjectCard({ subject }: { subject: Subject }) {
  const Icon = subject.icon

  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className="group relative flex h-full items-center gap-3.5 rounded-2xl border border-border/70 bg-card p-4 transition-all duration-200 outline-none hover:-translate-y-0.5 hover:border-brand/45 hover:bg-card/80 hover:shadow-lg hover:shadow-black/10 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-brand-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h3 className="truncate font-sans text-sm font-semibold tracking-tight">
          {subject.name}
        </h3>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {subject.tutors.toLocaleString("en-US")} tutors
        </p>
      </div>

      <ArrowUpRightIcon
        className="ml-auto size-4 shrink-0 text-muted-foreground/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
        aria-hidden="true"
      />
    </Link>
  )
}

export { SubjectCard }
