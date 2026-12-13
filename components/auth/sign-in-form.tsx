"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowRightIcon, Loader2Icon } from "lucide-react"

import { FormField, PasswordField } from "@/components/auth/form-field"
import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

function SignInForm() {
  const router = useRouter()
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const rememberMe = formData.get("remember") === "true"

    if (!email || !password) {
      setError("Enter your email and password to continue.")
      return
    }

    setPending(true)

    try {
      const { error: signInError } = await authClient.signIn.email({
        email,
        password,
        rememberMe,
        callbackURL: "/dashboard",
      })

      if (signInError) {
        setPending(false)
        setError(
          signInError.message ??
            "Those details did not match. Check your email and password."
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
      <FormField
        id="sign-in-email"
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        disabled={pending}
        required
      />

      <PasswordField
        id="sign-in-password"
        name="password"
        label="Password"
        placeholder="Your password"
        autoComplete="current-password"
        disabled={pending}
        required
      />

      <label className="flex w-fit cursor-pointer items-center gap-2 text-xs text-muted-foreground select-none">
        <input
          type="checkbox"
          name="remember"
          value="true"
          disabled={pending}
          className="size-4 rounded border-border accent-brand"
        />
        Keep me signed in on this device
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
            Signing in…
          </>
        ) : (
          <>
            Sign in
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

export { SignInForm }
