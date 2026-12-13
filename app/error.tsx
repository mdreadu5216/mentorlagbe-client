"use client"

import Link from "next/link"
import { useEffect } from "react"
import { AlertTriangleIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangleIcon className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-6 font-display text-4xl tracking-tight">Something went sideways</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        We hit an unexpected error while loading this page. You can try again, or head back home and
        we will get it sorted.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
        >
          Try again
        </button>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}>
          Back to home
        </Link>
      </div>
    </div>
  )
}
