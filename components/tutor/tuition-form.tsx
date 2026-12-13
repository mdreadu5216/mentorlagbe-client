"use client"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import { ImagePlusIcon, Loader2Icon, SendIcon, XIcon } from "lucide-react"
import { toast } from "sonner"

import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import type { Tuition } from "@/lib/types"

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "ICT",
  "Programming",
  "IELTS",
  "Accounting",
  "Bangla",
  "General Science",
]

const classLevels = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9-10",
  "HSC",
  "Admission",
  "IELTS",
  "University",
  "Beginner",
  "All levels",
]

const fieldClass =
  "h-11 w-full rounded-xl border border-border/70 bg-background/50 px-3.5 text-sm outline-none placeholder:text-muted-foreground/60 focus-visible:border-brand/60"

export function TuitionForm({ tuition }: { tuition?: Tuition }) {
  const router = useRouter()
  const { token, user } = useAuth()
  const bannerInput = useRef<HTMLInputElement>(null)
  const [banner, setBanner] = useState(tuition?.bannerImage ?? "")
  const [uploading, setUploading] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function uploadBanner(file: File) {
    if (!token) return

    const form = new FormData()
    form.set("image", file)

    setUploading(true)

    try {
      const response = await fetch("/api/uploads", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      })
      const payload = (await response.json()) as { url?: string; message?: string }

      if (!response.ok || !payload.url) {
        throw new Error(payload.message ?? "Upload failed.")
      }

      setBanner(payload.url)
      toast.success("Banner uploaded.")
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not upload that banner.")
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!token) return

    const formData = new FormData(event.currentTarget)
    const payload = {
      title: String(formData.get("title") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      classLevel: String(formData.get("classLevel") ?? "").trim(),
      mode: String(formData.get("mode") ?? "Online"),
      location: String(formData.get("location") ?? "").trim(),
      monthlyFee: Number(formData.get("monthlyFee") ?? 0),
      daysPerWeek: Number(formData.get("daysPerWeek") ?? 0),
      bannerImage: banner,
      description: String(formData.get("description") ?? "").trim(),
    }

    if (!payload.bannerImage) {
      setError("Please upload a banner image for this batch.")
      return
    }

    setPending(true)
    setError(null)

    try {
      if (tuition) {
        await apiRequest(`/tuitions/${tuition.id}`, { method: "PATCH", body: payload, token })
        toast.success("Tuition updated and sent back for approval.")
      } else {
        await apiRequest("/tuitions", { method: "POST", body: payload, token })
        toast.success("Tuition submitted. An admin will review it shortly.")
      }

      router.push("/dashboard/tutor/my-tuitions")
      router.refresh()
    } catch (caught) {
      const message =
        caught instanceof ApiError ? caught.message : "Could not save this tuition post."
      setError(message)
      toast.error(message)
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start"
    >
      <div className="space-y-5 rounded-2xl border border-border/70 bg-card p-5">
        <div className="grid gap-4">
          <label className="grid gap-1.5 text-[0.8rem] font-medium">
            Tuition title
            <input
              name="title"
              required
              minLength={8}
              maxLength={120}
              defaultValue={tuition?.title}
              placeholder="HSC Higher Mathematics — Weekly Batch"
              className={fieldClass}
              disabled={pending}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Subject
              <input
                name="subject"
                required
                list="subject-options"
                minLength={2}
                maxLength={60}
                defaultValue={tuition?.subject}
                placeholder="Mathematics"
                className={fieldClass}
                disabled={pending}
              />
              <datalist id="subject-options">
                {subjects.map((subject) => (
                  <option key={subject} value={subject} />
                ))}
              </datalist>
            </label>

            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Class level
              <input
                name="classLevel"
                required
                list="level-options"
                maxLength={60}
                defaultValue={tuition?.classLevel}
                placeholder="HSC"
                className={fieldClass}
                disabled={pending}
              />
              <datalist id="level-options">
                {classLevels.map((level) => (
                  <option key={level} value={level} />
                ))}
              </datalist>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Mode
              <select
                name="mode"
                defaultValue={tuition?.mode ?? "Online"}
                className={fieldClass}
                disabled={pending}
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </label>

            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Location
              <input
                name="location"
                required
                minLength={2}
                maxLength={120}
                defaultValue={tuition?.location}
                placeholder="Dhanmondi, Dhaka"
                className={fieldClass}
                disabled={pending}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Monthly fee (BDT)
              <input
                name="monthlyFee"
                type="number"
                required
                min={1}
                max={100000}
                defaultValue={tuition?.monthlyFee}
                placeholder="3500"
                className={fieldClass}
                disabled={pending}
              />
            </label>

            <label className="grid gap-1.5 text-[0.8rem] font-medium">
              Classes per week
              <input
                name="daysPerWeek"
                type="number"
                required
                min={1}
                max={7}
                defaultValue={tuition?.daysPerWeek ?? 3}
                className={fieldClass}
                disabled={pending}
              />
            </label>
          </div>

          <label className="grid gap-1.5 text-[0.8rem] font-medium">
            Description
            <textarea
              name="description"
              required
              rows={6}
              minLength={30}
              maxLength={2000}
              defaultValue={tuition?.description}
              placeholder="What will students learn, how are classes structured, and what makes your batch different?"
              className="w-full resize-y rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5 text-sm leading-relaxed outline-none placeholder:text-muted-foreground/60 focus-visible:border-brand/60"
              disabled={pending}
            />
          </label>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-border/70 bg-card p-5">
          <h2 className="font-heading text-lg">Banner image</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Uploaded through ImgBB in production, or local storage in demo mode.
          </p>

          <input
            ref={bannerInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void uploadBanner(file)
              event.target.value = ""
            }}
          />

          {banner ? (
            <div className="relative mt-3 overflow-hidden rounded-xl border border-border/70 bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element -- banner may be an ImgBB URL or local upload */}
              <img src={banner} alt="Tuition banner preview" className="aspect-[16/9] w-full object-cover" />
              <button
                type="button"
                aria-label="Remove banner"
                onClick={() => setBanner("")}
                className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-background/90 text-foreground shadow"
              >
                <XIcon className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => bannerInput.current?.click()}
              disabled={uploading}
              className="mt-3 flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background/40 text-xs text-muted-foreground transition-colors hover:border-brand/50"
            >
              {uploading ? (
                <Loader2Icon className="size-5 animate-spin text-brand" aria-hidden="true" />
              ) : (
                <ImagePlusIcon className="size-5 text-brand" aria-hidden="true" />
              )}
              {uploading ? "Uploading…" : "Upload a 16:9 banner"}
            </button>
          )}

          {banner ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-2 w-full rounded-full"
              onClick={() => bannerInput.current?.click()}
              disabled={uploading}
            >
              {uploading ? "Uploading…" : "Replace banner"}
            </Button>
          ) : null}
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-5 text-sm">
          <h2 className="font-heading text-lg">Before you submit</h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
            <li>· Every new or edited post goes back to the admin approval queue.</li>
            <li>
              · Free tutors can post two tuitions; Pro tutors post unlimited batches.
            </li>
            {user?.plan ? (
              <li className="flex items-center gap-2">
                · Your plan: <StatusBadge value={user.plan} />
              </li>
            ) : null}
          </ul>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/8 px-3 py-2 text-xs text-destructive"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending || uploading}
          className="h-11 w-full gap-2 rounded-full"
        >
          {pending ? (
            <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <SendIcon className="size-4" aria-hidden="true" />
          )}
          {pending ? "Saving…" : tuition ? "Save and resubmit" : "Submit for approval"}
        </Button>
      </aside>
    </form>
  )
}
