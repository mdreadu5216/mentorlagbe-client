"use client"

import { useState } from "react"
import {
  CheckIcon,
  MailIcon,
  PhoneIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"

import { DataState, EmptyState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatDate, formatTaka, initials } from "@/lib/format"
import type { Application, ApplicationStatus } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

const tabs: Array<{ value: "all" | ApplicationStatus; label: string }> = [
  { value: "all", label: "All applicants" },
  { value: "pending", label: "New" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
]

export function ApplicantBoard({ compact = false }: { compact?: boolean }) {
  const { token } = useAuth()
  const { data, loading, error, reload } = useApiData<{ items: Application[] }>(
    "/applications/received"
  )
  const [tab, setTab] = useState<"all" | ApplicationStatus>("all")
  const [busy, setBusy] = useState<string | null>(null)

  const items = data?.items ?? []
  const visible = tab === "all" ? items : items.filter((item) => item.status === tab)

  async function setStatus(application: Application, status: "accepted" | "rejected") {
    if (!token) return

    setBusy(application.id)

    try {
      await apiRequest(`/applications/${application.id}/status`, {
        method: "PATCH",
        token,
        body: { status },
      })
      toast.success(status === "accepted" ? "Applicant accepted." : "Applicant declined.")
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not update this application.")
    } finally {
      setBusy(null)
    }
  }

  if (compact) {
    return (
      <div>
        <DataState loading={loading} error={error} onRetry={reload} rows={2} />

        {!loading && !error ? (
          items.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
              No applications yet. Once a student applies, their details appear here.
            </p>
          ) : (
            <ul className="divide-y divide-border/60">
              {items.slice(0, 5).map((application) => (
                <li
                  key={application.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{application.studentName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {application.tuitionTitle} · {formatDate(application.appliedAt)}
                    </p>
                  </div>
                  <StatusBadge value={application.status} />
                </li>
              ))}
            </ul>
          )
        ) : null}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Applicant status">
        {tabs.map((item) => {
          const count =
            item.value === "all"
              ? items.length
              : items.filter((entry) => entry.status === item.value).length

          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={tab === item.value}
              onClick={() => setTab(item.value)}
              className={cn(
                "rounded-full border border-border/70 px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                tab === item.value && "border-brand/40 bg-brand/10 text-foreground"
              )}
            >
              {item.label}
              {!loading ? (
                <span className="ml-1.5 text-xs opacity-70">{count}</span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="mt-4">
        <DataState loading={loading} error={error} onRetry={reload} rows={3} />

        {!loading && !error ? (
          visible.length === 0 ? (
            <EmptyState
              title={items.length === 0 ? "No applicants yet" : "Nothing in this tab"}
              description={
                items.length === 0
                  ? "Publish an approved batch and students will start applying. You can accept or decline each applicant here."
                  : "Switch tabs to see the rest of your applicants."
              }
            />
          ) : (
            <ul className="space-y-3">
              {visible.map((application) => (
                <li
                  key={application.id}
                  className="rounded-2xl border border-border/70 bg-card p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/15 text-sm font-semibold">
                        {initials(application.studentName)}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium">{application.studentName}</p>
                          <StatusBadge value={application.status} />
                        </div>
                        <p className="truncate text-xs text-muted-foreground">
                          {application.tuitionTitle} · {formatTaka(application.monthlyFee)}/month
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Applied {formatDate(application.appliedAt)}
                    </p>
                  </div>

                  <div className="mt-3 grid gap-2 rounded-xl bg-muted/50 p-3 text-xs sm:grid-cols-2">
                    <p className="flex items-center gap-2">
                      <MailIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <a href={`mailto:${application.studentEmail}`} className="truncate hover:text-foreground">
                        {application.studentEmail}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <PhoneIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <a href={`tel:${application.studentPhone}`} className="truncate hover:text-foreground">
                        {application.studentPhone}
                      </a>
                    </p>
                    <p className="text-muted-foreground sm:col-span-2">
                      <span className="font-medium text-foreground">Schedule:</span>{" "}
                      {application.preferredSchedule}
                    </p>
                    {application.studentNote ? (
                      <p className="text-muted-foreground sm:col-span-2">
                        <span className="font-medium text-foreground">Note:</span>{" "}
                        {application.studentNote}
                      </p>
                    ) : null}
                  </div>

                  {application.status === "pending" ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy === application.id}
                        onClick={() => setStatus(application, "accepted")}
                        className="h-8 gap-1.5 rounded-full px-4 text-xs"
                      >
                        <CheckIcon className="size-3.5" aria-hidden="true" />
                        Accept
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busy === application.id}
                        onClick={() => setStatus(application, "rejected")}
                        className="h-8 gap-1.5 rounded-full px-4 text-xs"
                      >
                        <XIcon className="size-3.5" aria-hidden="true" />
                        Decline
                      </Button>
                    </div>
                  ) : null}

                  {application.review ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Student review: {application.review.rating}/5 — {application.review.feedback}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )
        ) : null}
      </div>
    </div>
  )
}
