"use client"

import Link from "next/link"
import { useState } from "react"
import { BookmarkXIcon, MapPinIcon } from "lucide-react"
import { toast } from "sonner"

import { DataState, EmptyState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatTaka } from "@/lib/format"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

type SavedTuition = {
  id: string
  title: string
  subject: string
  classLevel: string
  mode: "Online" | "Offline"
  location: string
  monthlyFee: number
  bannerImage: string
  tutorName: string
  approvalStatus: string
  isActive: boolean
}

export function SavedList() {
  const { token } = useAuth()
  const { data, loading, error, reload } = useApiData<{ items: SavedTuition[] }>(
    "/users/me/bookmarks"
  )
  const [busy, setBusy] = useState<string | null>(null)

  const items = data?.items ?? []

  async function remove(item: SavedTuition) {
    if (!token) return

    setBusy(item.id)

    try {
      await apiRequest(`/users/me/bookmarks/${item.id}`, { method: "POST", token })
      toast.success("Removed from saved tuitions.")
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not update your saved list.")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <DataState loading={loading} error={error} onRetry={reload} rows={3} />

      {!loading && !error ? (
        items.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            description="Tap “Save for later” on any approved batch to keep it here. Free accounts can save up to five tuitions."
            action={
              <Link
                href="/tuitions"
                className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
              >
                Browse tuitions
              </Link>
            }
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((item) => {
              const open = item.isActive && item.approvalStatus === "approved"

              return (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-border/70 bg-card p-3"
                >
                  <Link
                    href={`/tuitions/${item.id}`}
                    className="relative block w-24 shrink-0 overflow-hidden rounded-xl bg-muted"
                    aria-label={`View ${item.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- banner may be an SVG asset or ImgBB URL */}
                    <img
                      src={item.bannerImage}
                      alt=""
                      className="size-full object-cover"
                      loading="lazy"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="min-w-0 font-heading text-base leading-snug">
                        <Link href={`/tuitions/${item.id}`} className="hover:text-brand">
                          {item.title}
                        </Link>
                      </h3>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        aria-label={`Remove ${item.title} from saved tuitions`}
                        disabled={busy === item.id}
                        onClick={() => remove(item)}
                        className="shrink-0 rounded-full text-muted-foreground hover:text-destructive"
                      >
                        <BookmarkXIcon className="size-4" aria-hidden="true" />
                      </Button>
                    </div>

                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.tutorName} · {formatTaka(item.monthlyFee)}/month
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                      <StatusBadge value={item.mode} />
                      {!open ? (
                        <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-red-700 uppercase dark:text-red-300">
                          Closed
                        </span>
                      ) : null}
                      <span className="flex min-w-0 items-center gap-1 text-[0.7rem] text-muted-foreground">
                        <MapPinIcon className="size-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.location}</span>
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )
      ) : null}
    </div>
  )
}
