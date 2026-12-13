"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  BookmarkIcon,
  BookmarkCheckIcon,
  CheckCircle2Icon,
  Loader2Icon,
  LockIcon,
  SendIcon,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import type { TuitionDetail } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  tuitionId: string
  alreadyApplied: boolean
  isSaved: boolean
}

export function TuitionActions({ tuitionId, alreadyApplied, isSaved }: Props) {
  const { user, token, ready, refresh } = useAuth()
  const [applied, setApplied] = useState(alreadyApplied)
  const [saved, setSaved] = useState(isSaved)
  const [formOpen, setFormOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [savePending, setSavePending] = useState(false)

  // The server render does not know who is signed in, so re-sync per-user flags.
  useEffect(() => {
    if (!ready || !token || user?.role !== "student") return

    let active = true

    apiRequest<{ tuition: TuitionDetail }>(`/tuitions/${tuitionId}`, { token })
      .then((data) => {
        if (!active) return
        setApplied(data.tuition.alreadyApplied)
        setSaved(data.tuition.isSaved)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [ready, token, tuitionId, user?.role])

  async function toggleSaved() {
    if (!token) return

    setSavePending(true)

    try {
      const result = await apiRequest<{ saved: boolean }>(`/users/me/bookmarks/${tuitionId}`, {
        method: "POST",
        token,
      })
      setSaved(result.saved)
      toast.success(result.saved ? "Saved to your list." : "Removed from saved tuitions.")
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not update your saved list.")
    } finally {
      setSavePending(false)
    }
  }

  async function submitApplication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!token) return

    const formData = new FormData(event.currentTarget)
    const payload = {
      tuitionId,
      studentPhone: String(formData.get("studentPhone") ?? ""),
      preferredSchedule: String(formData.get("preferredSchedule") ?? ""),
      studentNote: String(formData.get("studentNote") ?? ""),
    }

    setPending(true)

    try {
      await apiRequest("/applications", { method: "POST", body: payload, token })
      setApplied(true)
      setFormOpen(false)
      toast.success("Application sent. The tutor will review it soon.")
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        const restored = await refresh()
        if (restored) {
          toast.error("Session refreshed. Please press Apply once more.")
        } else {
          toast.error("Your session expired. Please sign in again.")
        }
      } else {
        toast.error(error instanceof ApiError ? error.message : "Could not send your application.")
      }
    } finally {
      setPending(false)
    }
  }

  if (!ready) {
    return <div className="h-24 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-border/70 bg-background p-4">
        <p className="flex items-center gap-2 text-sm font-medium">
          <LockIcon className="size-4 text-brand" aria-hidden="true" />
          Sign in as a student to apply
        </p>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Applications are only available to student accounts. It takes a minute to create one.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href={`/sign-in?next=/tuitions/${tuitionId}`}
            className={cn(buttonVariants({ variant: "outline" }), "h-9 justify-center text-sm")}
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className={cn(buttonVariants({ variant: "default" }), "h-9 justify-center text-sm")}
          >
            Sign up
          </Link>
        </div>
      </div>
    )
  }

  if (user.role !== "student") {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/8 p-4 text-sm">
        <p className="font-medium">Applications are for student accounts only.</p>
        <p className="mt-1 text-xs text-muted-foreground">
          You are signed in as a {user.role}. Switch to a student account to apply for this batch.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {applied ? (
        <div className="rounded-2xl border border-brand/40 bg-brand/8 p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <CheckCircle2Icon className="size-4 text-brand" aria-hidden="true" />
            Application submitted
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            The tutor can now accept or decline. Track the status any time.
          </p>
          <Link
            href="/dashboard/student/my-applications"
            className="mt-2 inline-flex text-xs font-medium text-brand hover:text-foreground"
          >
            View my applications →
          </Link>
        </div>
      ) : formOpen ? (
        <form onSubmit={submitApplication} className="rounded-2xl border border-border/70 bg-background p-4">
          <p className="font-heading text-lg">Apply for this batch</p>
          <p className="mt-1 text-xs text-muted-foreground">
            The tutor sees your name, email and the details below.
          </p>

          <div className="mt-4 grid gap-3">
            <label className="grid gap-1.5 text-xs font-medium">
              Phone number
              <input
                name="studentPhone"
                required
                minLength={6}
                defaultValue={user.phone}
                placeholder="+8801XXXXXXXXX"
                className="h-10 rounded-xl border border-border/70 bg-card px-3 text-sm outline-none focus-visible:border-brand/50"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-medium">
              Preferred schedule
              <input
                name="preferredSchedule"
                required
                placeholder="e.g. Sat, Mon, Wed · 7:00 PM"
                className="h-10 rounded-xl border border-border/70 bg-card px-3 text-sm outline-none focus-visible:border-brand/50"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-medium">
              Short note
              <textarea
                name="studentNote"
                rows={3}
                maxLength={600}
                placeholder="What do you want to improve first?"
                className="resize-y rounded-xl border border-border/70 bg-card px-3 py-2 text-sm outline-none focus-visible:border-brand/50"
              />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="submit" disabled={pending} className="h-10 gap-2 rounded-full px-5">
              {pending ? (
                <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <SendIcon className="size-4" aria-hidden="true" />
              )}
              {pending ? "Sending…" : "Send application"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-10 rounded-full px-4"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <Button
          type="button"
          className="h-11 w-full gap-2 rounded-full text-sm"
          onClick={() => setFormOpen(true)}
        >
          <SendIcon className="size-4" aria-hidden="true" />
          Apply for tuition
        </Button>
      )}

      <Button
        type="button"
        variant="outline"
        onClick={toggleSaved}
        disabled={savePending}
        className="h-10 w-full gap-2 rounded-full text-sm"
      >
        {saved ? (
          <BookmarkCheckIcon className="size-4 text-brand" aria-hidden="true" />
        ) : (
          <BookmarkIcon className="size-4" aria-hidden="true" />
        )}
        {saved ? "Saved" : "Save for later"}
      </Button>
    </div>
  )
}
