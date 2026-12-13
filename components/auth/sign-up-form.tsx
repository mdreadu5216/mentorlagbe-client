"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  GraduationCapIcon,
  Loader2Icon,
} from "lucide-react"
import { toast } from "sonner"

import { FormField, PasswordField } from "@/components/auth/form-field"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { useAuth } from "@/lib/auth-provider"

const roles = [
  {
    value: "student",
    label: "Student",
    description: "Browse batches, apply and track progress",
    icon: GraduationCapIcon,
  },
  {
    value: "tutor",
    label: "Tutor",
    description: "Post tuitions and manage applicants",
    icon: BookOpenIcon,
  },
] as const

export function SignUpForm() {
  const router = useRouter()
  const { refresh } = useAuth()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")
    const role = formData.get("role") === "tutor" ? "tutor" : "student"
    const acceptedTerms = formData.get("terms") === "accepted"

    if (name.length < 2) {
      setError("Please enter your full name.")
      return
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (!acceptedTerms) {
      setError("Please accept the terms to continue.")
      return
    }

    setPending(true)
    setError(null)

    const { error: authError } = await authClient.signUp.email({
      name,
      email,
      password,
      role,
      callbackURL: "/dashboard",
    })

    if (authError) {
      const message =
        authError.status === 422 || authError.message?.toLowerCase().includes("exists")
          ? "An account with this email already exists. Try signing in instead."
          : authError.message || "Could not create your account."
      setError(message)
      toast.error(message)
      setPending(false)
      return
    }

    const user = await refresh(true)
    toast.success(`Welcome to MentorLagbe${user ? `, ${user.name.split(" ")[0]}` : ""}!`)

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <fieldset className="space-y-2">
        <legend className="text-[0.8rem] font-medium">I&apos;m joining as</legend>
        <div className="grid grid-cols-2 gap-2">
          {roles.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                name="role"
                value={option.value}
                defaultChecked={option.value === "student"}
                disabled={pending}
                required
                className="peer sr-only"
              />
              <span className="flex h-full flex-col gap-1 rounded-xl border border-border/70 bg-background/50 p-3 text-xs transition-colors peer-checked:border-brand/60 peer-checked:bg-brand/5 peer-focus-visible:ring-[3px] peer-focus-visible:ring-brand/25 peer-disabled:opacity-60">
                <span className="flex items-center gap-1.5 text-[0.8rem] font-medium text-foreground">
                  <option.icon className="size-4 text-brand" aria-hidden="true" />
                  {option.label}
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  {option.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <FormField
        id="sign-up-name"
        name="name"
        label="Full name"
        autoComplete="name"
        placeholder="Ayesha Rahman"
        required
        minLength={2}
        disabled={pending}
      />

      <FormField
        id="sign-up-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        disabled={pending}
      />

      <PasswordField
        id="sign-up-password"
        name="password"
        label="Password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        required
        minLength={8}
        disabled={pending}
      />

      <PasswordField
        id="sign-up-confirm"
        name="confirmPassword"
        label="Confirm password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        required
        minLength={8}
        disabled={pending}
      />

      <div className="space-y-1.5">
        <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            name="terms"
            value="accepted"
            required
            disabled={pending}
            className="mt-0.5 size-3.5 shrink-0 rounded border-border accent-[var(--brand)]"
          />
          <span>
            I agree to the MentorLagbe terms of service and privacy policy, and I confirm the
            details above are correct.
          </span>
        </label>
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
        disabled={pending}
        className="h-11 w-full gap-2 rounded-xl text-sm font-medium"
      >
        {pending ? (
          <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        )}
        {pending ? "Creating account…" : "Create free account"}
      </Button>
    </form>
  )
}
