import Link from "next/link"
import {
  BadgeCheckIcon,
  BookOpenCheckIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
} from "lucide-react"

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
        Your batches are waiting,{" "}
        <span className="text-brand italic">pick up where you left off</span>.
      </>
    ),
    description:
      "Sign in to review applications, manage tuition posts or keep an eye on your saved batches.",
    cardTitle: "Sign in to MentorLagbe",
    cardDescription: "Use the email you signed up with.",
    switchPrompt: "New to MentorLagbe?",
    switchLabel: "Create an account",
    switchHref: "/sign-up",
  },
  "sign-up": {
    eyebrow: "Join MentorLagbe",
    title: (
      <>
        Find the mentor who{" "}
        <span className="text-brand italic">changes everything</span>.
      </>
    ),
    description:
      "Create a free account as a student or tutor. Browse approved batches, apply with your schedule and track everything from one dashboard.",
    cardTitle: "Create your free account",
    cardDescription: "Free plan included. No card required.",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
}

const benefits = [
  {
    icon: ShieldCheckIcon,
    title: "Admin-approved listings",
    description: "Every tuition post is reviewed before it becomes public.",
  },
  {
    icon: BookOpenCheckIcon,
    title: "Everything in one dashboard",
    description: "Applications, applicants, saved batches and profile in one place.",
  },
  {
    icon: UsersIcon,
    title: "Students and tutors, connected",
    description: "Role-aware pages so you only see the tools you need.",
  },
]

function AuthShell({ mode, children }: { mode: AuthMode; children: React.ReactNode }) {
  const text = copy[mode]

  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 -left-40 -z-10 size-[36rem] rounded-full bg-brand/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full bg-amber-400/10 blur-[120px]"
      />

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center lg:gap-14 lg:px-8 lg:pt-16 lg:pb-24">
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
              <StarIcon className="size-3 fill-brand text-brand" aria-hidden="true" />
              4.9 average rating
            </span>
          </div>

          <div className="relative grid grid-cols-2 gap-3">
            {[
              { src: "/tutors/ayesha-rahman.jpg", name: "Ayesha Rahman", meta: "HSC maths · Pro tutor" },
              { src: "/tutors/daniel-whitfield.jpg", name: "Daniel Whitfield", meta: "Web development" },
            ].map((tutor) => (
              <figure
                key={tutor.name}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 bg-brand/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- local tutor portrait */}
                <img
                  src={tutor.src}
                  alt=""
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3">
                  <p className="text-sm font-semibold text-white">{tutor.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-[0.7rem] text-white/70">{tutor.meta}</p>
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
                <h2 className="font-heading text-lg tracking-tight">{text.cardTitle}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{text.cardDescription}</p>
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

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <BadgeCheckIcon className="size-3.5 text-brand" aria-hidden="true" />
              Sessions secured by BetterAuth
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export { AuthShell }
