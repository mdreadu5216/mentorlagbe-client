import Link from "next/link"
import {
  BadgeCheckIcon,
  CalendarCheckIcon,
  StarIcon,
  UsersIcon,
} from "lucide-react"

import { TutorPhoto } from "@/components/tutor-photo"
import { tutors } from "@/lib/tutors"
import { cn } from "@/lib/utils"

type AuthMode = "sign-in" | "sign-up"

export const tabs = [
  { mode: "sign-in" as const, href: "/sign-in", label: "Sign in" },
  { mode: "sign-up" as const, href: "/sign-up", label: "Sign up" },
]

const copy: Record<
  AuthMode,
  {
    eyebrow: string
    title: React.ReactNode
    description: string
    cardTitle: string
    cardDescription: string
    switchPrompt: string
    switchLabel: string
    switchHref: string
  }
> = {
  "sign-in": {
    eyebrow: "Welcome back",
    title: (
      <>
        Pick up right where you{" "}
        <span className="text-brand italic">left off</span>.
      </>
    ),
    description:
      "Your tutors, lesson notes and upcoming calls are all in one place. Sign in and your next session is two clicks away.",
    cardTitle: "Sign in to your account",
    cardDescription: "Use the email you booked your first lesson with.",
    switchPrompt: "New to Tutor Point?",
    switchLabel: "Sign up",
    switchHref: "/sign-up",
  },
  "sign-up": {
    eyebrow: "Join Tutor Point",
    title: (
      <>
        Your first lesson is{" "}
        <span className="text-brand italic">closer</span> than you think.
      </>
    ),
    description:
      "Create a free account to save tutors, keep every lesson note together and book intro calls without chasing emails.",
    cardTitle: "Sign up for Tutor Point",
    cardDescription: "Free to join. No card until you book a lesson.",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
}

const benefits = [
  {
    icon: BadgeCheckIcon,
    title: "Verified tutors only",
    description: "Interviewed, subject-tested and reviewed by learners.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Free 20-minute intro",
    description: "Meet a tutor before you spend anything at all.",
  },
  {
    icon: UsersIcon,
    title: "Switch anytime",
    description: "Your schedule and your notes follow you, not the tutor.",
  },
]

function AuthShell({
  mode,
  children,
}: {
  mode: AuthMode
  children: React.ReactNode
}) {
  const text = copy[mode]

  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 -left-40 -z-10 size-[36rem] rounded-full bg-brand/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full bg-brand/8 blur-[120px]"
      />

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[1fr_minmax(0,25.5rem)] lg:items-center lg:gap-14 lg:px-8 lg:pt-16 lg:pb-24">
        <aside className="relative hidden overflow-hidden rounded-[2rem] border border-border/70 bg-card/60 p-8 lg:flex lg:flex-col lg:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-brand/15 blur-3xl"
          />

          <div className="relative flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              Trusted by 12,000+ learners
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <StarIcon
                className="size-3 fill-brand text-brand"
                aria-hidden="true"
              />
              4.8 average rating
            </span>
          </div>

          <div className="relative grid grid-cols-2 gap-3">
            {tutors.slice(0, 2).map((tutor) => (
              <figure
                key={tutor.slug}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 bg-brand/10"
              >
                <TutorPhoto
                  tutor={tutor}
                  sizes="(max-width: 1024px) 40vw, 13rem"
                  decorative
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.03_162)] via-[oklch(0.16_0.03_162)]/25 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3">
                  <p className="text-sm font-semibold text-white">
                    {tutor.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[0.7rem] text-white/70">
                    ${tutor.price}/hr · {tutor.rating} rating
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <ul className="relative space-y-3.5 border-t border-border/60 pt-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <benefit.icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">{benefit.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <div className="w-full">
          <div className="mx-auto w-full max-w-md lg:mx-0">
            <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {text.eyebrow}
            </p>

            <h1 className="mt-3 font-display text-3xl leading-[1.05] tracking-tight sm:text-4xl">
              {text.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground lg:hidden">
              {text.description}
            </p>

            <div className="mt-7 rounded-[1.75rem] border border-border/70 bg-card/80 p-5 shadow-xl shadow-black/5 backdrop-blur sm:p-7">
              <nav
                aria-label="Account"
                className="grid grid-cols-2 gap-1 rounded-full border border-border/70 bg-muted/40 p-1"
              >
                {tabs.map((tab) => {
                  const isActive = tab.mode === mode

                  return (
                    <Link
                      key={tab.mode}
                      href={tab.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-full px-3 py-2 text-center text-sm font-medium transition-colors",
                        isActive
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-6">
                <h2 className="font-heading text-lg tracking-tight">
                  {text.cardTitle}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {text.cardDescription}
                </p>
              </div>

              {children}

              <p className="mt-6 text-center text-xs text-muted-foreground">
                {text.switchPrompt}{" "}
                <Link
                  href={text.switchHref}
                  className="font-medium text-brand underline-offset-4 hover:underline"
                >
                  {text.switchLabel}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export { AuthShell }
