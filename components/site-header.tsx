"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboardIcon, MenuIcon, UserRoundIcon } from "lucide-react"

import { SignOutButton } from "@/components/auth/sign-out-button"
import { Logo } from "@/components/logo"
import { ModeToggle } from "@/components/mode-toggle"
import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { UserAvatar } from "@/components/user-avatar"
import { useAuth } from "@/lib/auth-provider"
import { roleLabel } from "@/lib/format"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Browse tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/how-it-works" },
]

const roleTone: Record<string, string> = {
  student: "bg-brand/15 text-foreground",
  tutor: "bg-amber-500/15 text-amber-900 dark:text-amber-200",
  admin: "bg-slate-500/15 text-slate-900 dark:text-slate-200",
}

function NavLink({
  href,
  label,
  isActive,
  onNavigate,
  className,
}: {
  href: string
  label: string
  isActive: boolean
  onNavigate?: () => void
  className?: string
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        isActive && "bg-brand/12 text-foreground",
        className
      )}
    >
      {label}
    </Link>
  )
}

function SiteHeader() {
  const pathname = usePathname()
  const { user, ready } = useAuth()
  const [open, setOpen] = React.useState(false)

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto grid h-[4.25rem] w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 justify-self-center lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isActive={isActive(item.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          <ModeToggle />

          <span className="mx-1 hidden h-5 w-px bg-border lg:block" aria-hidden="true" />

          {!ready ? (
            <span
              className="hidden h-9 w-40 animate-pulse rounded-full bg-muted lg:block"
              aria-hidden="true"
            />
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-full border border-border/60 bg-card/60 py-1 pr-2.5 pl-1 transition-colors hover:border-brand/40 hover:bg-card"
              >
                <UserAvatar name={user.name} image={user.image} className="size-7" />
                <span className="hidden max-w-[9rem] truncate text-sm font-medium xl:inline">
                  {user.name}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase",
                    roleTone[user.role] ?? roleTone.student
                  )}
                >
                  {roleLabel(user.role)}
                </span>
              </Link>

              <Link
                href="/dashboard"
                aria-current={isActive("/dashboard") ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-9 px-3 text-sm font-medium md:inline-flex",
                  isActive("/dashboard") && "text-foreground"
                )}
              >
                Dashboard
              </Link>

              <Link
                href="/dashboard/profile"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-9 px-3 text-sm font-medium lg:inline-flex xl:hidden 2xl:inline-flex"
                )}
              >
                Update profile
              </Link>

              <SignOutButton className="hidden h-9 px-3 text-sm font-medium lg:inline-flex" />
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                aria-current={isActive("/sign-in") ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-9 px-3.5 text-sm font-medium sm:inline-flex",
                  isActive("/sign-in") && "text-foreground"
                )}
              >
                Sign in
              </Link>

              <Link
                href="/sign-up"
                aria-current={isActive("/sign-up") ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-9 rounded-full px-4 text-sm font-medium"
                )}
              >
                Sign up
              </Link>
            </>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon-sm" }),
                "rounded-full lg:hidden"
              )}
            >
              <MenuIcon />
            </SheetTrigger>

            <SheetContent side="right" className="w-[19rem] gap-0 p-0 sm:max-w-[19rem]">
              <SheetHeader className="border-b border-border/60 p-5">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <Logo />
                <SheetDescription className="sr-only">
                  Browse MentorLagbe pages, sign in or manage your account.
                </SheetDescription>
              </SheetHeader>

              {user ? (
                <div className="flex items-center gap-3 border-b border-border/60 p-4">
                  <UserAvatar name={user.name} image={user.image} className="size-10" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <span
                    className={cn(
                      "ml-auto rounded-full px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase",
                      roleTone[user.role] ?? roleTone.student
                    )}
                  >
                    {roleLabel(user.role)}
                  </span>
                </div>
              ) : null}

              <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    isActive={isActive(item.href)}
                    onNavigate={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-base"
                  />
                ))}

                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-base font-medium"
                    >
                      <LayoutDashboardIcon className="size-4 text-brand" aria-hidden="true" />
                      Dashboard
                    </Link>
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-base font-medium"
                    >
                      <UserRoundIcon className="size-4 text-brand" aria-hidden="true" />
                      Update profile
                    </Link>
                  </>
                ) : null}
              </nav>

              <SheetFooter className="mt-auto gap-2 border-t border-border/60 p-4">
                {user ? (
                  <SignOutButton
                    className="h-10 w-full rounded-full justify-center text-sm font-medium"
                    onSignedOut={() => setOpen(false)}
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/sign-in"
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 w-full justify-center rounded-full text-sm font-medium"
                      )}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/sign-up"
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-10 w-full justify-center rounded-full text-sm font-medium"
                      )}
                    >
                      Sign up
                    </Link>
                  </div>
                )}
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
