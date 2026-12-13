"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { LogOutIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-provider"
import { cn } from "@/lib/utils"

export function SignOutButton({
  className,
  onSignedOut,
}: {
  className?: string
  onSignedOut?: () => void
}) {
  const { signOut } = useAuth()
  const router = useRouter()
  const [pending, setPending] = useState(false)

  async function handleSignOut() {
    setPending(true)

    await signOut()
    toast.success("Signed out. See you soon!")
    onSignedOut?.()
    router.push("/")
    router.refresh()
  }

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={handleSignOut}
      disabled={pending}
      className={cn("gap-2", className)}
    >
      <LogOutIcon className="size-4" aria-hidden="true" />
      {pending ? "Signing out…" : "Sign out"}
    </Button>
  )
}
