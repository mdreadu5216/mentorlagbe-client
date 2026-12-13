import Link from "next/link"
import {
  BadgeCheckIcon,
  CalendarCheckIcon,
  CheckCircle2Icon,
  CreditCardIcon,
  FileSearchIcon,
  MessageSquareQuoteIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserRoundCheckIcon,
} from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "How it works",
  description:
    "See how MentorLagbe keeps tuition listings verified: students browse approved batches, tutors post and manage applicants, admins moderate every post.",
}

const studentSteps = [
  {
    icon: UserRoundCheckIcon,
    title: "Create a student account",
    body: "Sign up with your name, email and a password. Your free plan is active immediately.",
  },
  {
    icon: FileSearchIcon,
    title: "Search approved batches",
    body: "Filter by subject, class level or Online/Offline mode. Search runs server-side against MongoDB.",
  },
  {
    icon: MessageSquareQuoteIcon,
    title: "Apply with your schedule",
    body: "Send your phone, preferred schedule and a short note. Duplicate applications are blocked automatically.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Track every response",
    body: "Accepted, pending and rejected applications all live in your dashboard with clear status badges.",
  },
]

const tutorSteps = [
  {
    icon: UserRoundCheckIcon,
    title: "Sign up as a tutor",
    body: "Pick the tutor role at sign up. Free tutors can publish two batches, Pro tutors publish unlimited.",
  },
  {
    icon: SparklesIcon,
    title: "Post a tuition batch",
    body: "Add subject, class level, mode, monthly fee, schedule and a banner image. It is saved as pending.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Get admin approval",
    body: "An admin reviews every batch. Approved and active posts appear on the public browse page.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Manage applicants",
    body: "See every student application for your batches and accept or reject with one click.",
  },
]

const adminPoints = [
  "Approve or reject every tuition post",
  "Promote users between student, tutor and admin",
  "Track Stripe revenue and subscriptions",
  "Keep the public catalogue clean and trustworthy",
]

export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            A verified marketplace,{" "}
            <span className="italic text-brand">not a noticeboard</span>
          </>
        }
        description="MentorLagbe separates students, tutors and admins with real role-based permissions. Every listing passes moderation before it goes live."
        align="center"
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="student-flow" className="rounded-2xl border border-border/70 bg-card p-6">
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            For students
          </p>
          <h2 id="student-flow" className="mt-2 font-display text-3xl tracking-tight">
            Find, apply, learn
          </h2>

          <ol className="mt-6 space-y-5">
            {studentSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
                  <step.icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">
                    <span className="mr-1.5 text-muted-foreground">{index + 1}.</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="/tuitions"
            className={cn(buttonVariants({ variant: "default" }), "mt-7 h-10 rounded-full px-5")}
          >
            Browse tuitions
          </Link>
        </section>

        <section aria-labelledby="tutor-flow" className="rounded-2xl border border-border/70 bg-card p-6">
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            For tutors
          </p>
          <h2 id="tutor-flow" className="mt-2 font-display text-3xl tracking-tight">
            Post, approve, fill
          </h2>

          <ol className="mt-6 space-y-5">
            {tutorSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/12 text-amber-700 dark:text-amber-300">
                  <step.icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">
                    <span className="mr-1.5 text-muted-foreground">{index + 1}.</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="/sign-up"
            className={cn(buttonVariants({ variant: "outline" }), "mt-7 h-10 rounded-full px-5")}
          >
            Become a tutor
          </Link>
        </section>
      </div>

      <section className="mt-8 grid gap-8 rounded-2xl border border-border/70 bg-foreground p-8 text-background lg:grid-cols-[1fr_1fr] lg:p-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
            <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
            Moderation
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            Admins keep the catalogue honest.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-background/70">
            Nothing goes public automatically. New posts wait in a pending queue until an admin
            reviews the fee, schedule and description.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {adminPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 rounded-xl border border-white/15 p-3.5 text-sm text-background/85"
            >
              <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 grid gap-5 sm:grid-cols-3">
        {[
          {
            icon: CreditCardIcon,
            title: "Stripe Pro plans",
            body: "Upgrade for unlimited posts or saves. Payments are recorded and plans update instantly.",
          },
          {
            icon: BadgeCheckIcon,
            title: "Role-based dashboards",
            body: "Students, tutors and admins each get their own navigation, stats and permissions.",
          },
          {
            icon: MessageSquareQuoteIcon,
            title: "Reviews after acceptance",
            body: "Accepted students can leave a star rating and feedback, stored with the application.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-border/70 bg-card p-5">
            <span className="grid size-10 place-items-center rounded-xl bg-brand/12 text-brand">
              <item.icon className="size-4.5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-lg">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
