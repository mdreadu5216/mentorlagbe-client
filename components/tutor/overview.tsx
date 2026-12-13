"use client"

import Link from "next/link"
import {
  BadgeCheckIcon,
  FileTextIcon,
  PlusIcon,
  SparklesIcon,
  UsersIcon,
  UserRoundCheckIcon,
} from "lucide-react"

import { ApplicantBoard } from "@/components/tutor/applicant-board"
import { PageHeader, StatCard } from "@/components/dashboard/ui"
import { buttonVariants } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-provider"
import { roleLabel } from "@/lib/format"
import type { TutorStats } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

export function TutorOverview() {
  const { user } = useAuth()
  const { data, loading } = useApiData<TutorStats>("/stats/tutor")

  const stats: TutorStats = data ?? {
    totalTuitions: 0,
    approved: 0,
    pendingTuitions: 0,
    totalApplicants: 0,
    newApplicants: 0,
    plan: user?.plan ?? "free",
  }

  return (
    <div>
      <PageHeader
        eyebrow={`${roleLabel(user?.role ?? "tutor")} dashboard`}
        title={`Welcome back${user ? `, ${user.name.split(" ")[0]}` : ""}`}
        description="Post batches, review applicants and keep your tuition posts approved."
        actions={
          <>
            <Link
              href="/dashboard/tutor/post-tuition"
              className={cn(buttonVariants({ variant: "default" }), "h-10 gap-2 rounded-full px-5")}
            >
              <PlusIcon className="size-4" aria-hidden="true" />
              Post a tuition
            </Link>
            <Link
              href="/dashboard/tutor/my-tuitions"
              className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}
            >
              My tuitions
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
              label="Tuitions"
              value={stats.totalTuitions}
              hint={`${stats.approved} approved`}
              icon={FileTextIcon}
            />
            <StatCard
              label="Awaiting approval"
              value={stats.pendingTuitions}
              hint="In the admin queue"
              icon={BadgeCheckIcon}
              tone="amber"
            />
            <StatCard
              label="Applicants"
              value={stats.totalApplicants}
              hint="Across all batches"
              icon={UsersIcon}
              tone="sky"
            />
            <StatCard
              label="New requests"
              value={stats.newApplicants}
              hint="Waiting on your reply"
              icon={UserRoundCheckIcon}
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="self-start rounded-2xl border border-border/70 bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-xl">Latest applicants</h2>
            <Link
              href="/dashboard/tutor/applicants"
              className="text-xs font-medium text-brand hover:text-foreground"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4">
            <ApplicantBoard compact />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="rounded-2xl border border-brand/30 bg-brand/8 p-5">
            <SparklesIcon className="size-5 text-brand" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-xl">
              {stats.plan === "pro" ? "Pro tutor is active" : "Post more with Pro"}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {stats.plan === "pro"
                ? "Unlimited tuition posts, a verified Pro badge and priority placement are active."
                : "Free tutors publish two batches. Pro tutors publish unlimited posts for $15/month."}
            </p>
            <Link
              href="/pricing"
              className={cn(buttonVariants({ variant: "default" }), "mt-4 h-9 rounded-full px-4")}
            >
              {stats.plan === "pro" ? "View plan" : "Go Pro"}
            </Link>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card p-5">
            <h2 className="font-heading text-lg">Getting more applicants</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Use a clear, specific batch title.</li>
              <li>· Mention the weekly schedule inside the description.</li>
              <li>· Reply to new applicants the same day.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
