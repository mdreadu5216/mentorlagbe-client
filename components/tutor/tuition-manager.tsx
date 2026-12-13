"use client"

import Link from "next/link"
import { useState } from "react"
import {
  EyeIcon,
  EyeOffIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"
import { toast } from "sonner"

import { DataState, EmptyState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatDate, formatTaka } from "@/lib/format"
import type { Tuition } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

export function TuitionManager() {
  const { token } = useAuth()
  const { data, loading, error, reload } = useApiData<{ items: Tuition[] }>("/tuitions/mine")
  const [busy, setBusy] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  const items = data?.items ?? []

  async function toggleActive(tuition: Tuition) {
    if (!token) return

    setBusy(tuition.id)

    try {
      await apiRequest(`/tuitions/${tuition.id}/status`, {
        method: "PATCH",
        token,
        body: { isActive: !tuition.isActive },
      })
      toast.success(tuition.isActive ? "Tuition paused." : "Tuition reopened.")
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not update this tuition.")
    } finally {
      setBusy(null)
    }
  }

  async function remove(tuition: Tuition) {
    if (!token) return

    setBusy(tuition.id)

    try {
      await apiRequest(`/tuitions/${tuition.id}`, { method: "DELETE", token })
      toast.success("Tuition deleted along with its applications.")
      setConfirming(null)
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not delete this tuition.")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <div className="flex justify-end">
        <Link
          href="/dashboard/tutor/post-tuition"
          className={cn(buttonVariants({ variant: "default" }), "h-10 gap-2 rounded-full px-5")}
        >
          <PlusIcon className="size-4" aria-hidden="true" />
          Post a tuition
        </Link>
      </div>

      <div className="mt-5">
        <DataState loading={loading} error={error} onRetry={reload} rows={3} />

        {!loading && !error ? (
          items.length === 0 ? (
            <EmptyState
              title="No tuition posts yet"
              description="Publish your first batch with a banner, subject, fee and schedule. An admin reviews it before it goes public."
              action={
                <Link
                  href="/dashboard/tutor/post-tuition"
                  className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
                >
                  Post your first tuition
                </Link>
              }
            />
          ) : (
            <ul className="space-y-3">
              {items.map((tuition) => (
                <li
                  key={tuition.id}
                  className="rounded-2xl border border-border/70 bg-card p-3 sm:p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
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
                            <h3 className="font-heading text-lg leading-snug">
                              <Link href={`/tuitions/${tuition.id}`} className="hover:text-brand">
                                {tuition.title}
                              </Link>
                            </h3>
                            <StatusBadge value={tuition.approvalStatus} />
                            <StatusBadge value={tuition.isActive ? "Online" : "Offline"} />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {tuition.subject} · {tuition.classLevel} ·{" "}
                            {formatTaka(tuition.monthlyFee)}/month · {tuition.daysPerWeek} days/week
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Posted {formatDate(tuition.createdAt)}
                        </p>
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {tuition.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
                        <Link
                          href={`/dashboard/tutor/my-tuitions/${tuition.id}/edit`}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "h-8 gap-1.5 rounded-full px-3 text-xs"
                          )}
                        >
                          <PencilIcon className="size-3.5" aria-hidden="true" />
                          Edit
                        </Link>

                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={busy === tuition.id}
                          onClick={() => toggleActive(tuition)}
                          className="h-8 gap-1.5 rounded-full px-3 text-xs"
                        >
                          {tuition.isActive ? (
                            <EyeOffIcon className="size-3.5" aria-hidden="true" />
                          ) : (
                            <EyeIcon className="size-3.5" aria-hidden="true" />
                          )}
                          {tuition.isActive ? "Pause" : "Reopen"}
                        </Button>

                        {confirming === tuition.id ? (
                          <span className="ml-auto flex items-center gap-2 text-xs">
                            <span className="text-muted-foreground">Delete permanently?</span>
                            <Button
                              type="button"
                              size="sm"
                              variant="destructive"
                              disabled={busy === tuition.id}
                              onClick={() => remove(tuition)}
                              className="h-8 rounded-full px-3 text-xs"
                            >
                              Yes, delete
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => setConfirming(null)}
                              className="h-8 rounded-full px-3 text-xs"
                            >
                              Cancel
                            </Button>
                          </span>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => setConfirming(tuition.id)}
                            className="ml-auto h-8 gap-1.5 rounded-full px-3 text-xs text-muted-foreground hover:text-destructive"
                          >
                            <Trash2Icon className="size-3.5" aria-hidden="true" />
                            Delete
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}
      </div>
    </div>
  )
}
