"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  BookmarkIcon,
  FilePlus2Icon,
  FileTextIcon,
  LayoutDashboardIcon,
  MenuIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  ReceiptTextIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"

import { SignOutButton } from "@/components/auth/sign-out-button"
import { ModeToggle } from "@/components/mode-toggle"
import { StatusBadge } from "@/components/status-badge"
import { UserAvatar } from "@/components/user-avatar"
import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useAuth } from "@/lib/auth-provider"
import { roleLabel } from "@/lib/format"
import { cn } from "@/lib/utils"

const navByRole = {
  student: [
    { href: "/dashboard/student", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/dashboard/student/my-applications", label: "My applications", icon: FileTextIcon },
    { href: "/dashboard/student/saved", label: "Saved tuitions", icon: BookmarkIcon },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRoundIcon },
  ],
  tutor: [
    { href: "/dashboard/tutor", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/dashboard/tutor/post-tuition", label: "Post a tuition", icon: FilePlus2Icon },
    { href: "/dashboard/tutor/my-tuitions", label: "My tuitions", icon: FileTextIcon },
    { href: "/dashboard/tutor/applicants", label: "Applicants", icon: UsersIcon },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRoundIcon },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/dashboard/admin/users", label: "Users", icon: UsersIcon },
    { href: "/dashboard/admin/tuitions", label: "Tuition approvals", icon: ShieldCheckIcon },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: ReceiptTextIcon },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRoundIcon },
  ],
} as const

const requiredRoleFor = (pathname: string) => {
  if (pathname.startsWith("/dashboard/student")) return "student" as const
  if (pathname.startsWith("/dashboard/tutor")) return "tutor" as const
  if (pathname.startsWith("/dashboard/admin")) return "admin" as const
  return null
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[100rem] px-4 py-10 sm:px-6 lg:px-8" aria-busy="true">
      <span className="sr-only">Loading your dashboard…</span>
      <div className="h-9 w-64 animate-pulse rounded-xl bg-muted" />
      <div className="mt-3 h-4 w-96 animate-pulse rounded-full bg-muted" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
      <div className="mt-6 h-72 animate-pulse rounded-2xl bg-muted" />
    </div>
  )
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const requiredRole = requiredRoleFor(pathname)

  useEffect(() => {
    if (!ready) return

    if (!user) {
      router.replace(`/sign-in?next=${encodeURIComponent(pathname)}`)
      return
    }

    if (requiredRole && user.role !== requiredRole) {
      router.replace("/dashboard")
    }
  }, [ready, user, requiredRole, pathname, router])

  if (!ready || !user) return <DashboardSkeleton />
  if (requiredRole && user.role !== requiredRole) return <DashboardSkeleton />

  const items = navByRole[user.role]
  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`))

  const nav = (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {items.map((item) => {
        const active = isActive(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            aria-current={active ? "page" : undefined}
            title={collapsed ? item.label : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              active && "bg-brand/12 text-foreground",
              collapsed && "justify-center px-0"
            )}
          >
            <item.icon className="size-4 shrink-0" aria-hidden="true" />
            {!collapsed ? <span className="truncate">{item.label}</span> : null}
          </Link>
        )
      })}
    </nav>
  )

  const profileCard = (
    <div
      className={cn(
        "rounded-2xl border border-border/70 bg-background p-3",
        collapsed && "flex justify-center p-2"
      )}
    >
      <div className={cn("flex items-center gap-2.5", collapsed && "flex-col")}>
        <UserAvatar name={user.name} image={user.image} className="size-9" />
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-[0.7rem] text-muted-foreground">{user.email}</p>
          </div>
        ) : null}
      </div>
      {!collapsed ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-muted px-2 py-0.5 text-[0.62rem] font-semibold tracking-wide uppercase">
            {roleLabel(user.role)}
          </span>
          <StatusBadge value={user.plan} />
        </div>
      ) : null}
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-[100rem] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div
        className={cn(
          "lg:grid lg:gap-8",
          collapsed ? "lg:grid-cols-[4.5rem_1fr]" : "lg:grid-cols-[16rem_1fr]"
        )}
      >
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-3">
            {profileCard}

            <div className="rounded-2xl border border-border/70 bg-card p-2">
              {nav}
              <div className="mt-2 border-t border-border/60 pt-2">
                <SignOutButton className="w-full justify-start gap-2 rounded-xl px-3 py-2.5 text-sm font-medium" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCollapsed((current) => !current)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {collapsed ? (
                <PanelLeftOpenIcon className="size-4" aria-hidden="true" />
              ) : (
                <>
                  <PanelLeftCloseIcon className="size-4" aria-hidden="true" />
                  Collapse sidebar
                </>
              )}
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card px-3 py-2.5 lg:hidden">
            <Link href="/dashboard" className="flex min-w-0 items-center gap-2.5">
              <UserAvatar name={user.name} image={user.image} className="size-8" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="text-[0.68rem] text-muted-foreground">
                  {roleLabel(user.role)} · {user.plan === "pro" ? "Pro" : "Free"} plan
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-1">
              <ModeToggle />
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger
                  aria-label="Open dashboard menu"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon-sm" }),
                    "rounded-full"
                  )}
                >
                  <MenuIcon />
                </SheetTrigger>
                <SheetContent side="right" className="w-[18rem] gap-0 p-0 sm:max-w-[18rem]">
                  <SheetHeader className="border-b border-border/60 p-4">
                    <SheetTitle className="text-base">Dashboard</SheetTitle>
                    <SheetDescription className="text-xs">
                      Signed in as {user.email}
                    </SheetDescription>
                  </SheetHeader>
                  <div className="p-3">
                    {profileCard}
                    <div className="mt-3 rounded-2xl border border-border/70 bg-card p-2">{nav}</div>
                    <SignOutButton className="mt-3 w-full justify-start gap-2 rounded-xl px-3 py-2.5 text-sm font-medium" />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {children}

          <div className="mt-8 flex items-center justify-between rounded-2xl border border-border/70 bg-card px-4 py-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <WalletIcon className="size-3.5" aria-hidden="true" />
              {user.role === "admin"
                ? "Admin account — full moderation access"
                : user.plan === "pro"
                  ? "Pro plan — limits lifted"
                  : "Free plan — upgrade any time"}
            </span>
            {user.role === "admin" ? null : (
              <Link href="/pricing" className="font-medium text-brand hover:text-foreground">
                View plans →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
