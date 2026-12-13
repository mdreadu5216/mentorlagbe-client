import type { Metadata } from "next"
import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BookOpenIcon,
  CompassIcon,
  MailIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react"

import { SignOutButton } from "@/components/dashboard/sign-out-button"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your Tutor Point dashboard — account details, saved tutors and next steps.",
  robots: { index: false, follow: false },
}

const quickLinks = [
  {
    href: "/find-a-tutor",
    title: "Find a tutor",
    description: "Browse verified tutors by subject, level and price.",
    icon: CompassIcon,
  },
  {
    href: "/fit",
    title: "Take the fit test",
    description: "Four questions for a shortlist scored on how you learn.",
    icon: SparklesIcon,
  },
  {
    href: "/subjects",
    title: "Explore subjects",
    description: "40+ subjects from maths and science to languages.",
    icon: BookOpenIcon,
  },
]

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    redirect("/sign-in")
  }

  const { user } = session
  const firstName = user.name?.trim().split(/\s+/)[0] || "there"
  const initials = (user.name ?? "Tutor Point")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
  const joined = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(new Date(user.createdAt))

  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-40 -z-10 size-[36rem] rounded-full bg-brand/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full bg-brand/8 blur-[120px]"
      />

      <section className="mx-auto w-full max-w-6xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              Your dashboard
            </span>

            <h1 className="mt-5 font-display text-4xl leading-[1.0] tracking-tight sm:text-5xl">
              Welcome back,{" "}
              <span className="text-brand italic">{firstName}</span>.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Your account is ready. Save tutors, take the fit test and keep
              every lesson note in one place.
            </p>
          </div>

          <SignOutButton className="h-10 shrink-0 rounded-full px-4" />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <section
            aria-labelledby="account-heading"
            className="rounded-[1.75rem] border border-border/70 bg-card/80 p-6 shadow-xl shadow-black/5 backdrop-blur sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand/12 font-heading text-xl text-brand">
                {initials}
              </span>
              <div className="min-w-0">
                <h2
                  id="account-heading"
                  className="truncate font-heading text-lg tracking-tight"
                >
                  {user.name}
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                  <MailIcon className="size-3.5 shrink-0" aria-hidden="true" />
                  {user.email}
                </p>
              </div>
            </div>

            <dl className="mt-8 grid gap-4 border-t border-border/60 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Member since
                </dt>
                <dd className="mt-1 text-sm font-medium">{joined}</dd>
              </div>

              <div>
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Account status
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium">
                  {user.emailVerified ? (
                    <>
                      <BadgeCheckIcon
                        className="size-4 text-brand"
                        aria-hidden="true"
                      />
                      Email verified
                    </>
                  ) : (
                    <>
                      <ShieldCheckIcon
                        className="size-4 text-brand"
                        aria-hidden="true"
                      />
                      Active
                    </>
                  )}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Plan
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  Free learner account
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="quick-links-heading"
            className="rounded-[1.75rem] border border-border/70 bg-card/80 p-6 shadow-xl shadow-black/5 backdrop-blur"
          >
            <h2
              id="quick-links-heading"
              className="font-heading text-lg tracking-tight"
            >
              Next steps
            </h2>

            <ul className="mt-4 space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/60"
                  >
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <link.icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-sm font-medium">
                        {link.title}
                        <ArrowRightIcon
                          className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                        {link.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  )
}
