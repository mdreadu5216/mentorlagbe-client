"use client"

import Link from "next/link"
import { useState } from "react"
import {
  CalendarClockIcon,
  CheckCircle2Icon,
  MessageSquareQuoteIcon,
  StarIcon,
  Trash2Icon,
  Undo2Icon,
} from "lucide-react"
import { toast } from "sonner"

import { DataState, EmptyState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatDate, formatTaka } from "@/lib/format"
import type { Application, ApplicationStatus } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

const tabs: Array<{ value: "all" | ApplicationStatus; label: string }> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
]

function ReviewForm({
  application,
  onDone,
}: {
  application: Application
  onDone: () => void
}) {
  const { token } = useAuth()
  const [rating, setRating] = useState(5)
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!token) return

    const formData = new FormData(event.currentTarget)

    setPending(true)

    try {
      await apiRequest(`/applications/${application.id}/review`, {
        method: "POST",
        token,
        body: {
          rating,
          feedback: String(formData.get("feedback") ?? ""),
        },
      })
      toast.success("Thanks for reviewing this batch.")
      onDone()
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not save your review.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="mt-3 rounded-xl border border-border/70 bg-background p-3">
      <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
        {Array.from({ length: 5 }).map((_, index) => {
          const value = index + 1
          const active = value <= rating

          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${value} star${value > 1 ? "s" : ""}`}
              onClick={() => setRating(value)}
              className="rounded p-0.5 text-brand"
            >
              <StarIcon
                className={cn("size-5", active ? "fill-current" : "text-muted-foreground/40")}
                aria-hidden="true"
              />
            </button>
          )
        })}
      </div>

      <textarea
        name="feedback"
        rows={2}
        required
        minLength={3}
        maxLength={600}
        placeholder="How was the teaching, schedule and communication?"
        className="mt-2 w-full resize-y rounded-lg border border-border/70 bg-card px-3 py-2 text-sm outline-none focus-visible:border-brand/50"
      />

      <div className="mt-2 flex gap-2">
        <Button type="submit" size="sm" disabled={pending} className="h-8 rounded-full px-4">
          {pending ? "Sending…" : "Submit review"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="h-8 rounded-full px-3"
          onClick={onDone}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}

export function StudentApplicationsPanel({ compact = false }: { compact?: boolean }) {
  const { token } = useAuth()
  const { data, loading, error, reload } = useApiData<{ items: Application[] }>("/applications/mine")
  const [tab, setTab] = useState<"all" | ApplicationStatus>("all")
  const [reviewing, setReviewing] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const items = data?.items ?? []
  const visible = tab === "all" ? items : items.filter((item) => item.status === tab)

  async function withdraw(application: Application) {
    if (!token) return

    setBusy(application.id)

    try {
      await apiRequest(`/applications/${application.id}`, { method: "DELETE", token })
      toast.success("Application withdrawn.")
      await reload()
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not withdraw this application.")
    } finally {
      setBusy(null)
    }
  }

  if (!compact) {
    return (
      <div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Application status">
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
                title={items.length === 0 ? "No applications yet" : "Nothing in this tab"}
                description={
                  items.length === 0
                    ? "Browse approved batches and send your first application. Tutors usually reply within a day."
                    : "Try another status tab to see the rest of your applications."
                }
                action={
                  items.length === 0 ? (
                    <Link
                      href="/tuitions"
                      className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
                    >
                      Browse tuitions
                    </Link>
                  ) : null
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
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-lg leading-snug">
                            <Link
                              href={`/tuitions/${application.tuitionId}`}
                              className="hover:text-brand"
                            >
                              {application.tuitionTitle}
                            </Link>
                          </h3>
                          <StatusBadge value={application.status} />
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {application.subject} · {formatTaka(application.monthlyFee)}/month ·{" "}
                          {application.tutorName}
                        </p>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        Applied {formatDate(application.appliedAt)}
                      </p>
                    </div>

                    <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                      <div className="flex items-start gap-2">
                        <CalendarClockIcon
                          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-muted-foreground">Preferred schedule</dt>
                          <dd className="font-medium">{application.preferredSchedule}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MessageSquareQuoteIcon
                          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-muted-foreground">Your note</dt>
                          <dd className="font-medium">
                            {application.studentNote || "No note added."}
                          </dd>
                        </div>
                      </div>
                    </dl>

                    {application.review ? (
                      <div className="mt-3 rounded-xl bg-brand/8 p-3 text-xs">
                        <p className="flex items-center gap-1 font-medium text-foreground">
                          <StarIcon className="size-3.5 fill-brand text-brand" aria-hidden="true" />
                          You rated this batch {application.review.rating}/5
                        </p>
                        <p className="mt-1 text-muted-foreground">{application.review.feedback}</p>
                      </div>
                    ) : null}

                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
                      <Link
                        href={`/tuitions/${application.tuitionId}`}
                        className="text-xs font-medium text-brand hover:text-foreground"
                      >
                        View batch
                      </Link>

                      <a
                        href={`mailto:${application.tutorEmail}`}
                        className="text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        Message tutor
                      </a>

                      {application.status === "pending" ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={busy === application.id}
                          onClick={() => withdraw(application)}
                          className="ml-auto h-8 gap-1.5 rounded-full px-3 text-xs text-muted-foreground hover:text-destructive"
                        >
                          {busy === application.id ? (
                            <Undo2Icon className="size-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Trash2Icon className="size-3.5" aria-hidden="true" />
                          )}
                          Withdraw
                        </Button>
                      ) : null}

                      {application.status === "accepted" && !application.review ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setReviewing(reviewing === application.id ? null : application.id)
                          }
                          className="ml-auto h-8 gap-1.5 rounded-full px-3 text-xs"
                        >
                          <CheckCircle2Icon className="size-3.5 text-brand" aria-hidden="true" />
                          Leave a review
                        </Button>
                      ) : null}
                    </div>

                    {reviewing === application.id ? (
                      <ReviewForm
                        application={application}
                        onDone={() => {
                          setReviewing(null)
                          void reload()
                        }}
                      />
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

  return (
    <div>
      <DataState loading={loading} error={error} onRetry={reload} rows={compact ? 2 : 3} />

      {!loading && !error ? (
        items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
            No applications yet.{" "}
            <Link href="/tuitions" className="font-medium text-brand hover:text-foreground">
              Browse tuitions →
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-border/60">
            {items.slice(0, 5).map((application) => (
              <li
                key={application.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{application.tuitionTitle}</p>
                  <p className="text-xs text-muted-foreground">
                    {application.tutorName} · applied {formatDate(application.appliedAt)}
                  </p>
                </div>
                <StatusBadge value={application.status} />
              </li>
            ))}
          </ul>
        )
      ) : null}

      {!loading && !error && items.length > 0 ? (
        <Link
          href="/dashboard/student/my-applications"
          className="mt-4 inline-flex text-sm font-medium text-brand hover:text-foreground"
        >
          Manage all applications →
        </Link>
      ) : null}
    </div>
  )
}
