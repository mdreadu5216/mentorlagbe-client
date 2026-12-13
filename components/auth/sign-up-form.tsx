"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  BookOpenIcon,
  GraduationCapIcon,
  Loader2Icon,
} from "lucide-react"

import { FormField, PasswordField } from "@/components/auth/form-field"
import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const roles = [
  {
    value: "student",
    label: "Student",
    description: "Book lessons and track progress",
    icon: GraduationCapIcon,
  },
  {
    value: "tutor",
    label: "Tutor",
    description: "Teach students and manage bookings",
    icon: BookOpenIcon,
  },
] as const

function SignUpForm() {
  const router = useRouter()
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")
    const role = formData.get("role") === "tutor" ? "tutor" : "student"
    const acceptedTerms = formData.get("terms") === "accepted"

    if (!name || !email || !password) {
      setError("Please fill in every field before continuing.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (!acceptedTerms) {
      setError("Please accept the terms of service to create an account.")
      return
    }

    setPending(true)

    try {
      const { error: signUpError } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
        callbackURL: "/dashboard",
      })

      if (signUpError) {
        setPending(false)
        setError(
          signUpError.message ??
            "We could not create your account. Please try again."
        )
        return
      }

      router.push("/dashboard")
      router.refresh()
    } catch {
      setPending(false)
      setError("Something went wrong. Check your connection and try again.")
    }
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
        type="text"
        label="Full name"
        placeholder="Ayesha Rahman"
        autoComplete="name"
        disabled={pending}
        required
      />

      <FormField
        id="sign-up-email"
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        disabled={pending}
        required
      />

      <PasswordField
        id="sign-up-password"
        name="password"
        label="Password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        minLength={8}
        disabled={pending}
        required
      />

      <PasswordField
        id="sign-up-confirm-password"
        name="confirmPassword"
        label="Confirm password"
        placeholder="Repeat your password"
        autoComplete="new-password"
        minLength={8}
        disabled={pending}
        required
      />

      <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-muted-foreground select-none">
        <input
          type="checkbox"
          name="terms"
          value="accepted"
          disabled={pending}
          required
          className="mt-0.5 size-4 shrink-0 rounded border-border accent-brand"
        />
        I agree to the Tutor Point terms of service and privacy policy.
      </label>

      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-xs leading-relaxed text-destructive"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className={cn(
          buttonVariants(),
          "group mt-2 h-11 w-full gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85"
        )}
      >
        {pending ? (
          <>
            <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
            Creating your account…
          </>
        ) : (
          <>
            Sign up
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  )
}

export { SignUpForm }
