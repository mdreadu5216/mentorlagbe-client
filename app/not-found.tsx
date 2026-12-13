import Link from "next/link"
import { CompassIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="grid size-14 place-items-center rounded-full bg-brand/12 text-brand">
        <CompassIcon className="size-6" aria-hidden="true" />
      </span>
      <p className="mt-6 text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        404 — page not found
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">
        This page took a different tuition.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        The link may be outdated or the batch might have been removed by its tutor. Let&apos;s get
        you back to the good stuff.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}>
          Back to home
        </Link>
        <Link href="/tuitions" className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}>
          Browse tuitions
        </Link>
      </div>
    </div>
  )
}
