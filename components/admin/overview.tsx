"use client"

import Link from "next/link"
import {
  BadgeCheckIcon,
  BanknoteIcon,
  GraduationCapIcon,
  HourglassIcon,
  ReceiptTextIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { PageHeader, StatCard } from "@/components/dashboard/ui"
import { buttonVariants } from "@/components/ui/button"
import { formatUsd } from "@/lib/format"
import type { AdminStats } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

const quickLinks = [
  {
    href: "/dashboard/admin/tuitions",
    label: "Tuition approvals",
    description: "Approve or reject pending tuition posts.",
    icon: ShieldCheckIcon,
  },
  {
    href: "/dashboard/admin/users",
    label: "User management",
    description: "Search accounts and change roles.",
    icon: UsersIcon,
  },
  {
    href: "/dashboard/admin/transactions",
    label: "Transactions",
    description: "Review Stripe and demo payments.",
    icon: ReceiptTextIcon,
  },
]

export function AdminOverview() {
  const { data, loading } = useApiData<AdminStats>("/stats/admin")

  const stats: AdminStats = data ?? {
    totalUsers: 0,
    totalTutors: 0,
    totalStudents: 0,
    totalAdmins: 0,
    totalTuitions: 0,
    pendingTuitions: 0,
    approvedTuitions: 0,
    rejectedTuitions: 0,
    totalPayments: 0,
    totalRevenue: 0,
  }

  return (
    <div>
      <PageHeader
        eyebrow="Admin dashboard"
        title="Platform overview"
        description="Moderation queue, accounts and revenue at a glance."
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-muted" />
          ))
        ) : (
          <>
            <StatCard
              label="Total users"
              value={stats.totalUsers}
              hint={`${stats.totalStudents} students · ${stats.totalTutors} tutors`}
              icon={UsersIcon}
            />
            <StatCard
              label="Pending approvals"
              value={stats.pendingTuitions}
              hint="Waiting in the queue"
              icon={HourglassIcon}
              tone="amber"
            />
            <StatCard
              label="Approved tuitions"
              value={stats.approvedTuitions}
              hint={`${stats.totalTuitions} posted in total`}
              icon={GraduationCapIcon}
            />
            <StatCard
              label="Revenue"
              value={formatUsd(stats.totalRevenue)}
              hint={`${stats.totalPayments} payments recorded`}
              icon={BanknoteIcon}
              tone="sky"
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-border/70 bg-card p-5">
          <h2 className="font-heading text-xl">Moderation snapshot</h2>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              { label: "Awaiting review", value: stats.pendingTuitions, tone: "text-amber-700 dark:text-amber-300" },
              { label: "Approved & live", value: stats.approvedTuitions, tone: "text-brand" },
              { label: "Rejected", value: stats.rejectedTuitions, tone: "text-red-700 dark:text-red-300" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/60 px-3.5 py-2.5"
              >
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className={cn("font-heading text-xl", row.tone)}>{row.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/dashboard/admin/tuitions?status=pending"
            className={cn(buttonVariants({ variant: "default" }), "mt-4 h-10 gap-2 rounded-full px-5")}
          >
            <BadgeCheckIcon className="size-4" aria-hidden="true" />
            Review pending posts
          </Link>
        </section>

        <section className="space-y-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card p-4 transition-colors hover:border-brand/40"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/12 text-brand">
                <link.icon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium">{link.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {link.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  )
}
