"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import type { VariantProps } from "class-variance-authority"
import { Loader2Icon, LogOutIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

function SignOutButton({
  variant = "outline",
  className,
  onSignedOut,
}: {
  variant?: VariantProps<typeof buttonVariants>["variant"]
  className?: string
  onSignedOut?: () => void
}) {
  const router = useRouter()
  const [pending, setPending] = React.useState(false)

  async function handleSignOut() {
    setPending(true)

    try {
      await authClient.signOut()
    } finally {
      onSignedOut?.()
      router.push("/")
      router.refresh()
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending}
      aria-busy={pending}
      className={cn(
        buttonVariants({ variant }),
        "h-10 gap-1.5 rounded-full px-4 text-sm font-medium",
        className
      )}
    >
      {pending ? (
        <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <LogOutIcon className="size-4" aria-hidden="true" />
      )}
      Sign out
    </button>
  )
}

export { SignOutButton }
