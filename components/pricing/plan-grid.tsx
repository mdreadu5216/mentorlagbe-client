"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BadgeCheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import type { ProPlan } from "@/lib/types"
import { cn } from "@/lib/utils"

export function PlanGrid() {
  const router = useRouter()
  const { user, token, ready } = useAuth()
  const [plans, setPlans] = useState<ProPlan[]>([])
  const [demo, setDemo] = useState(false)
  const [pendingPlan, setPendingPlan] = useState<string | null>(null)

  useEffect(() => {
    apiRequest<{ demo: boolean; plans: ProPlan[] }>("/payments/config")
      .then((data) => {
        setPlans(data.plans)
        setDemo(data.demo)
      })
      .catch(() => {})
  }, [])

  async function startCheckout(planId: "pro-student" | "pro-tutor") {
    if (!ready) return

    if (!user || !token) {
      router.push(`/sign-in?next=/pricing`)
      return
    }

    setPendingPlan(planId)

    try {
      const result = await apiRequest<{ demo: boolean; url: string }>("/payments/checkout", {
        method: "POST",
        body: { planId },
        token,
      })

      if (result.url.startsWith("/")) {
        router.push(result.url)
      } else {
        window.location.assign(result.url)
      }
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not start checkout.")
      setPendingPlan(null)
    }
  }

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      <div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl">Free</h2>
          <p className="font-display text-3xl">$0</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          For trying MentorLagbe with no commitment.
        </p>

        <ul className="mt-5 flex-1 space-y-2.5 text-sm">
          {[
            "Create a student or tutor account",
            "Browse every approved batch",
            "Apply to unlimited tuitions",
            "Post up to 2 tuitions (tutor)",
            "Save up to 5 tuitions (student)",
          ].map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <BadgeCheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 w-full rounded-full"
          onClick={() => router.push(user ? "/dashboard" : "/sign-up")}
        >
          {user ? "Go to dashboard" : "Start for free"}
        </Button>
      </div>

      {(["pro-student", "pro-tutor"] as const).map((planId) => {
        const plan = plans.find((item) => item.id === planId)
        const isTutorPlan = planId === "pro-tutor"
        const audience = isTutorPlan ? "Tutors" : "Students"
        const price = plan?.amount ?? (isTutorPlan ? 15 : 10)
        const matchesRole = user?.role === planId.replace("pro-", "")

        return (
          <div
            key={planId}
            className={cn(
              "relative flex flex-col overflow-hidden rounded-2xl border p-6",
              isTutorPlan
                ? "border-brand/40 bg-brand/8"
                : "border-border/70 bg-card"
            )}
          >
            {isTutorPlan ? (
              <span className="absolute top-5 right-5 rounded-full bg-foreground px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-background uppercase">
                Most popular
              </span>
            ) : null}

            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl">{isTutorPlan ? "Pro Tutor" : "Pro Student"}</h2>
              <p className="font-display text-3xl">
                ${price}
                <span className="text-base text-muted-foreground">/mo</span>
              </p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {isTutorPlan
                ? "Unlimited tuition posts and a verified Pro badge."
                : "Unlimited saved batches and priority application review."}
            </p>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm">
              {(isTutorPlan
                ? [
                    "Unlimited tuition posts",
                    "Pro verification badge",
                    "Priority placement in search",
                    "Applicant management tools",
                    "Everything in Free",
                  ]
                : [
                    "Unlimited saved tuitions",
                    "Priority application review",
                    "Pro student badge",
                    "Everything in Free",
                    "Cancel anytime",
                  ]
              ).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <BadgeCheckIcon className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              type="button"
              className="mt-6 h-11 w-full gap-2 rounded-full"
              disabled={pendingPlan !== null}
              onClick={() => startCheckout(planId)}
            >
              {pendingPlan === planId ? (
                <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <SparklesIcon className="size-4" aria-hidden="true" />
              )}
              {user && !matchesRole
                ? `Switch to a ${audience.toLowerCase()} account`
                : `Subscribe for ${audience.toLowerCase()}`}
            </Button>

            <p className="mt-2 text-center text-[0.7rem] text-muted-foreground">
              {demo ? "Demo checkout — no real charge in this environment." : "Secure checkout by Stripe."}
            </p>
          </div>
        )
      })}
    </div>
  )
}
