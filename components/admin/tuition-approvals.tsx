"use client"

import Link from "next/link"
import { useState } from "react"
import { CheckIcon, ExternalLinkIcon, SearchIcon, XIcon } from "lucide-react"
import { toast } from "sonner"

import { DataState, EmptyState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { apiRequest, ApiError, buildQuery } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatDate, formatTaka } from "@/lib/format"
import type { ApprovalStatus, Pagination, Tuition } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

type StatusFilter = "all" | ApprovalStatus

const tabs: Array<{ value: StatusFilter; label: string }> = [
  { value: "all", label: "All posts" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
]

export function TuitionApprovals({ initialStatus = "all" }: { initialStatus?: StatusFilter }) {
  const { token } = useAuth()
  const [status, setStatus] = useState<StatusFilter>(initialStatus)
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(1)
  const [busy, setBusy] = useState<string | null>(null)

  const path = `/admin/tuitions${buildQuery({ status, q: query, page, limit: 8 })}`
  const { data, loading, error, reload } = useApiData<{
    items: Tuition[]
    pagination: Pagination
  }>(path)

  const items = data?.items ?? []
  const totalPages = data?.pagination.pages ?? 1

  async function decide(tuition: Tuition, approvalStatus: "approved" | "rejected") {
    if (!token) return

    setBusy(tuition.id)

    try {
      await apiRequest(`/admin/tuitions/${tuition.id}/approval`, {
        method: "PATCH",
        token,
        body: { approvalStatus },
      })
      toast.success(`Tuition ${approvalStatus}.`)
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not update this tuition.")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Approval status">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={status === tab.value}
              onClick={() => {
                setStatus(tab.value)
                setPage(1)
              }}
              className={cn(
                "rounded-full border border-border/70 px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                status === tab.value && "border-brand/40 bg-brand/10 text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="flex w-full items-center gap-2 rounded-xl border border-border/70 bg-card px-3 py-2 sm:w-64">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search tuitions</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Title, subject or tutor email"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
        </label>
      </div>

      <div className="mt-4">
        <DataState loading={loading} error={error} onRetry={reload} rows={4} />

        {!loading && !error ? (
          items.length === 0 ? (
            <EmptyState
              title="Nothing in this queue"
              description="When tutors publish or update a batch it lands here for review."
            />
          ) : (
            <ul className="space-y-3">
              {items.map((tuition) => (
                <li
                  key={tuition.id}
                  className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-card p-3 sm:flex-row"
                >
                  <div className="w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-36">
                    {/* eslint-disable-next-line @next/next/no-img-element -- banner may be an SVG asset or ImgBB URL */}
                    <img
                      src={tuition.bannerImage}
                      alt=""
                      className="aspect-[16/9] size-full object-cover sm:aspect-[16/10]"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-base leading-snug">{tuition.title}</h3>
                          <StatusBadge value={tuition.approvalStatus} />
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {tuition.subject} · {tuition.classLevel} · {formatTaka(tuition.monthlyFee)}
                          /month · {tuition.tutorName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {tuition.tutorEmail} · posted {formatDate(tuition.createdAt)}
                        </p>
                      </div>

                      <Link
                        href={`/tuitions/${tuition.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-foreground"
                      >
                        Preview
                        <ExternalLinkIcon className="size-3" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy === tuition.id || tuition.approvalStatus === "approved"}
                        onClick={() => decide(tuition, "approved")}
                        className="h-8 gap-1.5 rounded-full px-4 text-xs"
                      >
                        <CheckIcon className="size-3.5" aria-hidden="true" />
                        Approve
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busy === tuition.id || tuition.approvalStatus === "rejected"}
                        onClick={() => decide(tuition, "rejected")}
                        className="h-8 gap-1.5 rounded-full px-4 text-xs"
                      >
                        <XIcon className="size-3.5" aria-hidden="true" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}
      </div>

      {totalPages > 1 ? (
        <nav aria-label="Pagination" className="mt-5 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-full px-4"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            Page {data?.pagination.page ?? page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-full px-4"
            disabled={page >= totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            Next
          </Button>
        </nav>
      ) : null}
    </div>
  )
}
