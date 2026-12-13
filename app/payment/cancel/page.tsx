import Link from "next/link"
import { ArrowLeftIcon, InfoIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Payment cancelled",
}

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <span className="grid size-14 place-items-center rounded-full bg-muted">
        <InfoIcon className="size-6 text-muted-foreground" aria-hidden="true" />
      </span>

      <h1 className="mt-6 font-display text-4xl tracking-tight">Checkout cancelled</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        No payment was taken and your plan has not changed. You can pick up where you left off
        whenever you are ready.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/pricing"
          className={cn(buttonVariants({ variant: "default" }), "h-10 gap-2 rounded-full px-5")}
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          Back to plans
        </Link>
        <Link
          href="/tuitions"
          className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}
        >
          Browse tuitions
        </Link>
      </div>
    </div>
  )
}
