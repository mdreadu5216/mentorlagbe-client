"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { CheckCircle2Icon, Loader2Icon, XCircleIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { cn } from "@/lib/utils"

type State = "verifying" | "success" | "error"

export default function PaymentSuccessPage() {
  const { token, ready, refresh, user } = useAuth()
  const [state, setState] = useState<State>("verifying")
  const [message, setMessage] = useState("Confirming your payment…")

  useEffect(() => {
    if (!ready) return

    const params = new URLSearchParams(window.location.search)
    const demo = params.get("demo")
    const plan = params.get("plan")
    const sessionId = params.get("session_id")

    async function confirm() {
      if (!token) {
        setState("error")
        setMessage("Please sign in so we can confirm the payment on your account.")
        return
      }

      try {
        if (demo && plan) {
          await apiRequest("/payments/demo-complete", {
            method: "POST",
            body: { planId: plan },
            token,
          })
        } else if (sessionId) {
          await apiRequest(`/payments/verify-session?session_id=${encodeURIComponent(sessionId)}`, {
            token,
          })
        } else {
          throw new Error("This link is missing a checkout reference.")
        }

        await refresh()
        setState("success")
        setMessage("Your account is now on the Pro plan. Every limit has been lifted.")
      } catch (error) {
        setState("error")
        setMessage(
          error instanceof ApiError
            ? error.message
            : error instanceof Error
              ? error.message
              : "We could not confirm this payment."
        )
      }
    }

    void confirm()
  }, [ready, token, refresh])

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6">
      {state === "verifying" ? (
        <span className="grid size-14 place-items-center rounded-full bg-muted">
          <Loader2Icon className="size-6 animate-spin text-brand" aria-hidden="true" />
        </span>
      ) : state === "success" ? (
        <span className="grid size-14 place-items-center rounded-full bg-brand/15">
          <CheckCircle2Icon className="size-7 text-brand" aria-hidden="true" />
        </span>
      ) : (
        <span className="grid size-14 place-items-center rounded-full bg-destructive/10">
          <XCircleIcon className="size-7 text-destructive" aria-hidden="true" />
        </span>
      )}

      <h1 className="mt-6 font-display text-4xl tracking-tight">
        {state === "verifying"
          ? "Confirming payment"
          : state === "success"
            ? "You are on Pro"
            : "Payment not confirmed"}
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground" aria-live="polite">
        {message}
      </p>

      {state === "success" ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Signed in as {user?.email}. A record has been saved to your payment history.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
        >
          Go to dashboard
        </Link>
        <Link
          href="/pricing"
          className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}
        >
          Back to plans
        </Link>
      </div>
    </div>
  )
}
