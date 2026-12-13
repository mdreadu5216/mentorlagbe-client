"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { useAuth } from "@/lib/auth-provider"

const homeByRole = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
} as const

export default function DashboardIndexPage() {
  const { user, ready } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!ready) return

    if (!user) {
      router.replace("/sign-in?next=/dashboard")
      return
    }

    router.replace(homeByRole[user.role])
  }, [ready, user, router])

  return (
    <div className="mx-auto w-full max-w-7xl" aria-busy="true">
      <span className="sr-only">Opening your dashboard…</span>
      <div className="h-9 w-56 animate-pulse rounded-xl bg-muted" />
      <div className="mt-3 h-4 w-80 animate-pulse rounded-full bg-muted" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  )
}
