"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowRightIcon, Loader2Icon } from "lucide-react"
import { toast } from "sonner"

import { FormField, PasswordField } from "@/components/auth/form-field"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { useAuth } from "@/lib/auth-provider"

export function SignInForm() {
  const router = useRouter()
  const { refresh } = useAuth()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")

    setPending(true)
    setError(null)

    const { error: authError } = await authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    })

    if (authError) {
      const message =
        authError.status === 401
          ? "Incorrect email or password. Please try again."
          : authError.message || "Could not sign you in."
      setError(message)
      toast.error(message)
      setPending(false)
      return
    }

    const user = await refresh(true)
    toast.success(`Welcome back${user ? `, ${user.name.split(" ")[0]}` : ""}!`)

    const next = new URLSearchParams(window.location.search).get("next")
    router.push(next && next.startsWith("/") ? next : "/dashboard")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <FormField
        id="sign-in-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        disabled={pending}
      />

      <PasswordField
        id="sign-in-password"
        name="password"
        label="Password"
        autoComplete="current-password"
        placeholder="Your password"
        required
        minLength={8}
        disabled={pending}
      />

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
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  )
}
