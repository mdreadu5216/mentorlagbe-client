"use client"

import { useRef, useState } from "react"
import { CameraIcon, Loader2Icon, SaveIcon } from "lucide-react"
import { toast } from "sonner"

import { FormField } from "@/components/auth/form-field"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { UserAvatar } from "@/components/user-avatar"
import { apiRequest, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { roleLabel } from "@/lib/format"
import type { SessionUser } from "@/lib/types"

export function ProfileForm() {
  const { user, token, setUser } = useAuth()
  const fileInput = useRef<HTMLInputElement>(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [image, setImage] = useState<string | null>(user?.image ?? null)

  if (!user || !token) return null

  async function uploadAvatar(file: File) {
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

      setImage(payload.url)
      toast.success("Image uploaded. Save your profile to apply it.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not upload that image.")
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    setSaving(true)

    try {
      const result = await apiRequest<{ user: SessionUser }>("/users/me", {
        method: "PATCH",
        token,
        body: {
          name: String(formData.get("name") ?? "").trim(),
          phone: String(formData.get("phone") ?? "").trim(),
          bio: String(formData.get("bio") ?? "").trim(),
          ...(image ? { image } : {}),
        },
      })

      setUser(result.user)
      toast.success("Profile updated.")
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not save your profile.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <aside className="rounded-2xl border border-border/70 bg-card p-5">
        <div className="flex flex-col items-center text-center">
          <UserAvatar name={user.name} image={image} className="size-20 text-lg" />

          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void uploadAvatar(file)
              event.target.value = ""
            }}
          />

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => fileInput.current?.click()}
            className="mt-4 gap-2 rounded-full"
          >
            {uploading ? (
              <Loader2Icon className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <CameraIcon className="size-3.5" aria-hidden="true" />
            )}
            {uploading ? "Uploading…" : "Change photo"}
          </Button>

          <p className="mt-4 font-heading text-xl">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.email}</p>

          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase">
              {roleLabel(user.role)}
            </span>
            <StatusBadge value={user.plan} />
          </div>
        </div>

        <dl className="mt-6 space-y-3 border-t border-border/60 pt-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Account plan</dt>
            <dd className="font-medium">{user.plan === "pro" ? "Pro" : "Free"}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Role</dt>
            <dd className="font-medium">{roleLabel(user.role)}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Photo</dt>
            <dd className="font-medium">{image ? "Custom" : "Initials"}</dd>
          </div>
        </dl>
      </aside>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
        <h2 className="font-heading text-xl">Personal details</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your name appears on applications and tuition posts. Tutors and students can see your bio.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <FormField
            id="profile-name"
            name="name"
            label="Full name"
            defaultValue={user.name}
            required
            minLength={2}
            maxLength={80}
            disabled={saving}
          />

          <FormField
            id="profile-email"
            name="email"
            label="Email (read only)"
            type="email"
            defaultValue={user.email}
            readOnly
            disabled
          />

          <FormField
            id="profile-phone"
            name="phone"
            label="Phone number"
            type="tel"
            defaultValue={user.phone}
            placeholder="+8801XXXXXXXXX"
            maxLength={30}
            disabled={saving}
          />

          <div className="space-y-1.5">
            <label htmlFor="profile-bio" className="text-[0.8rem] font-medium">
              Short bio
            </label>
            <textarea
              id="profile-bio"
              name="bio"
              rows={4}
              defaultValue={user.bio}
              maxLength={600}
              disabled={saving}
              placeholder="Tell students what you teach, or what you are preparing for."
              className="w-full resize-y rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5 text-sm outline-none placeholder:text-muted-foreground/60 focus-visible:border-brand/60 sm:col-span-2"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
          <p className="text-xs text-muted-foreground">
            Changes are saved to your MentorLagbe account immediately.
          </p>
          <Button type="submit" disabled={saving} className="h-10 gap-2 rounded-full px-5">
            {saving ? (
              <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <SaveIcon className="size-4" aria-hidden="true" />
            )}
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
    </div>
  )
}
