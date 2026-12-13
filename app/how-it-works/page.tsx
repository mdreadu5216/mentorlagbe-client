import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  ChevronRightIcon,
  ClipboardListIcon,
  ClockIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  UsersIcon,
  VideoIcon,
  WalletIcon,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "How it works",
  description:
    "See how Tutor Point works: tell us what you need, compare verified tutors, book a free intro call and start 1:1 lessons with progress reports.",
}

const steps = [
  {
    icon: ClipboardListIcon,
    title: "Tell us what you need",
    description:
      "Pick a subject and tell us your level, goals and when you are free.",
  },
  {
    icon: UsersIcon,
    title: "Get matched",
    description:
      "We shortlist verified tutors who fit your subject, schedule and budget.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Book a free intro",
    description:
      "Meet your tutor for 20 minutes to check the fit. No card needed.",
  },
  {
    icon: TrendingUpIcon,
    title: "Learn and track progress",
    description:
      "Weekly 1:1 lessons with notes and a progress report after each session.",
  },
]

const features = [
  {
    icon: ShieldCheckIcon,
    title: "Verified tutors",
    description:
      "Every tutor passes an interview, a subject test and a trial lesson before joining.",
  },
  {
    icon: ClockIcon,
    title: "Flexible scheduling",
    description:
      "Book around work, school or time zones — lessons run seven days a week.",
  },
  {
    icon: VideoIcon,
    title: "1:1 online lessons",
    description:
      "Live sessions on an interactive whiteboard, recorded on request.",
  },
  {
    icon: TrendingUpIcon,
    title: "Progress you can see",
    description:
      "After every lesson you get notes and one clear next step to work on.",
  },
  {
    icon: WalletIcon,
    title: "Money-back guarantee",
    description:
      "Not the right fit? Your first two lessons are refunded, no questions asked.",
  },
  {
    icon: RefreshCwIcon,
    title: "Switch anytime",
    description:
      "Change tutors or subjects whenever you need — your schedule stays yours.",
  },
]

const faqs = [
  {
    question: "How much do lessons cost?",
    answer:
      "Tutors set their own rates, typically between $16 and $35 per hour. The price is shown on every profile and there are no booking fees.",
  },
  {
    question: "How does the free intro call work?",
    answer:
      "Every tutor offers a free 20-minute call. You talk about goals, level and schedule, then decide whether to continue. No card is required to book it.",
  },
  {
    question: "Can I reschedule a lesson?",
    answer:
      "Yes. You can reschedule or cancel up to 12 hours before the lesson at no cost, directly with your tutor.",
  },
  {
    question: "What if I am not happy with my tutor?",
    answer:
      "Tell us within your first two paid lessons and we will either find you a new tutor or refund those lessons — whichever you prefer.",
  },
  {
    question: "How do I pay?",
    answer:
      "Pay per lesson, or buy a bundle of 5 or 10 sessions at a discount. Payments are handled securely and tutors are paid only after a lesson takes place.",
  },
]

export default function HowItWorksPage() {
  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <section className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-foreground">
            How it works
          </span>
        </nav>

        <div className="mt-6 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            How it works
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            From first search to your{" "}
            <span className="text-brand italic">first A</span>.
          </h1>
          <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            No agencies, no packages to decode. Just four simple steps between
            you and a tutor who actually fits.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/find-a-tutor"
              className={cn(
                buttonVariants(),
                "group h-11 w-full gap-1.5 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85 sm:w-auto"
              )}
            >
              Find a tutor
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/subjects"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto"
              )}
            >
              Browse subjects
            </Link>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
            Four steps, no guesswork
          </h2>
          <ol className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-border/70 bg-card p-5"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand/10">
                  <step.icon
                    className="size-5 text-foreground"
                    aria-hidden="true"
                  />
                </span>
                <span
                  className="absolute top-5 right-5 font-mono text-xs text-muted-foreground"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-base tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-pretty text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
            Why learners choose Tutor Point
          </h2>
          <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm shadow-brand/25">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-base tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-pretty text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
            Common questions
          </h2>
          <Accordion className="mt-6 rounded-2xl border border-border/70 bg-card px-5 sm:px-6">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="py-4 text-base font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-12 text-center text-brand-foreground sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full border border-brand-foreground/10"
            />

            <h2 className="font-display text-2xl tracking-tight text-balance sm:text-3xl">
              Ready to try it for free?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pretty text-brand-foreground/75 sm:text-base">
              Pick a tutor, book a free 20-minute intro call, and decide after
              you have spoken to them.
            </p>

            <Link
              href="/find-a-tutor"
              className={cn(
                buttonVariants(),
                "group mt-6 inline-flex h-10 gap-1.5 rounded-full bg-brand-foreground px-5 text-sm font-semibold text-brand hover:bg-brand-foreground/90"
              )}
            >
              Find a tutor
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </section>
    </main>
  )
}
