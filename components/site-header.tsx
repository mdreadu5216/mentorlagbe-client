"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { GraduationCapIcon, MenuIcon } from "lucide-react"

import { SignOutButton } from "@/components/dashboard/sign-out-button"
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
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Find a tutor", href: "/find-a-tutor" },
  { label: "Subjects", href: "/subjects" },
  { label: "Fit test", href: "/fit" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Reviews", href: "/reviews" },
]

function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Tutor Point — home"
      className="group flex shrink-0 items-center gap-2.5"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm shadow-brand/30 transition-transform duration-300 group-hover:-rotate-6">
        <GraduationCapIcon
          className="size-5"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </span>
      <span className="font-heading text-xl tracking-tight whitespace-nowrap">
        Tutor Point
      </span>
    </Link>
  )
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
  const [open, setOpen] = React.useState(false)
  const { data: session } = authClient.useSession()
  const signedIn = Boolean(session?.user)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  // Both auth links live in the header. The one matching the current page gets
  // aria-current so the header reflects where you are.
  const onSignIn = isActive("/sign-in")
  const onSignUp = isActive("/sign-up")
  const onDashboard = isActive("/dashboard")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/55">
      <div className="mx-auto grid h-[4.25rem] w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Logo />

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 justify-self-center lg:flex"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isActive={isActive(item.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <ModeToggle />

          <span
            className="mx-1 hidden h-5 w-px bg-border lg:block"
            aria-hidden="true"
          />

          {signedIn ? (
            <>
              <Link
                href="/dashboard"
                aria-current={onDashboard ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-10 px-4 text-sm font-medium lg:inline-flex",
                  onDashboard && "text-foreground"
                )}
              >
                Dashboard
              </Link>

              <SignOutButton
                variant="ghost"
                className="hidden h-10 px-4 text-sm font-medium lg:inline-flex"
              />
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                aria-current={onSignIn ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-10 px-4 text-sm font-medium lg:inline-flex",
                  onSignIn && "text-foreground"
                )}
              >
                Sign in
              </Link>

              <Link
                href="/sign-up"
                aria-current={onSignUp ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-10 px-4 text-sm font-medium lg:inline-flex",
                  onSignUp && "text-foreground"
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

            <SheetContent
              side="right"
              className="w-[19rem] gap-0 p-0 sm:max-w-[19rem]"
            >
              <SheetHeader className="border-b border-border/60 p-5">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <Logo onNavigate={() => setOpen(false)} />
                <SheetDescription className="sr-only">
                  Browse Tutor Point pages, sign in or create an account.
                </SheetDescription>
              </SheetHeader>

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
              </nav>

              <SheetFooter className="mt-auto gap-2 border-t border-border/60 p-4">
                {signedIn ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/dashboard"
                      aria-current={onDashboard ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 w-full rounded-full text-sm font-medium"
                      )}
                    >
                      Dashboard
                    </Link>
                    <SignOutButton
                      variant="outline"
                      className="h-10 w-full rounded-full text-sm font-medium"
                      onSignedOut={() => setOpen(false)}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/sign-in"
                      aria-current={onSignIn ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 w-full rounded-full text-sm font-medium"
                      )}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/sign-up"
                      aria-current={onSignUp ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 w-full rounded-full text-sm font-medium"
                      )}
                    >
                      Sign up
                    </Link>
                  </div>
                )}

                <div className="mt-2 flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2">
                  <span className="text-sm text-muted-foreground">
                    Appearance
                  </span>
                  <ModeToggle />
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
