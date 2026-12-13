"use client"

import Link from "next/link"
import {
  BookmarkIcon,
  CheckCircle2Icon,
  ClockIcon,
  FileTextIcon,
  SparklesIcon,
} from "lucide-react"

import { StudentApplicationsPanel } from "@/components/student/applications-panel"
import { PageHeader, StatCard } from "@/components/dashboard/ui"
import { buttonVariants } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-provider"
import { roleLabel } from "@/lib/format"
import type { StudentStats } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

export function StudentOverview() {
  const { user } = useAuth()
  const { data, loading } = useApiData<StudentStats>("/stats/student")

  const stats: StudentStats = data ?? {
    totalApplied: 0,
    accepted: 0,
    pending: 0,
    saved: 0,
    plan: user?.plan ?? "free",
  }

  return (
    <div>
      <PageHeader
        eyebrow={`${roleLabel(user?.role ?? "student")} dashboard`}
        title={`Welcome back${user ? `, ${user.name.split(" ")[0]}` : ""}`}
        description="Track applications, saved batches and your plan from one place."
        actions={
          <>
            <Link
              href="/tuitions"
              className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
            >
              Browse tuitions
            </Link>
            <Link
              href="/dashboard/student/saved"
              className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}
            >
              Saved tuitions
            </Link>
          </>
        }
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-muted" />
          ))
        ) : (
          <>
            <StatCard
              label="Applications"
              value={stats.totalApplied}
              hint="Every batch you applied to"
              icon={FileTextIcon}
            />
            <StatCard
              label="Accepted"
              value={stats.accepted}
              hint="Tutors said yes"
              icon={CheckCircle2Icon}
              tone="brand"
            />
            <StatCard
              label="Pending review"
              value={stats.pending}
              hint="Waiting on tutors"
              icon={ClockIcon}
              tone="amber"
            />
            <StatCard
              label="Saved"
              value={stats.saved}
              hint={stats.plan === "pro" ? "Unlimited on Pro" : "5 allowed on Free"}
              icon={BookmarkIcon}
              tone="sky"
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="self-start rounded-2xl border border-border/70 bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-xl">Latest applications</h2>
            <Link
              href="/dashboard/student/my-applications"
              className="text-xs font-medium text-brand hover:text-foreground"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4">
            <StudentApplicationsPanel compact />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="rounded-2xl border border-brand/30 bg-brand/8 p-5">
            <SparklesIcon className="size-5 text-brand" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-xl">
              {stats.plan === "pro" ? "You are on Pro" : "Upgrade to Pro"}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {stats.plan === "pro"
                ? "Unlimited saved tuitions and priority application review are active on your account."
                : "Save unlimited tuitions and get priority review on your applications for $10/month."}
            </p>
            <Link
              href="/pricing"
              className={cn(buttonVariants({ variant: "default" }), "mt-4 h-9 rounded-full px-4")}
            >
              {stats.plan === "pro" ? "View plan" : "See Pro plans"}
            </Link>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card p-5">
            <h2 className="font-heading text-lg">Application tips</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Share a schedule you can actually keep.</li>
              <li>· Mention the exact topic you want to improve.</li>
              <li>· Reply to tutor emails within a day.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
