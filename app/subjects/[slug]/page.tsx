import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  SearchIcon,
  StarIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

import { SubjectCard } from "@/components/subject-card"
import { buttonVariants } from "@/components/ui/button"
import {
  getRelatedSubjects,
  getSubjectBySlug,
  subjects,
  type Subject,
} from "@/lib/subjects"
import { cn } from "@/lib/utils"

export const dynamicParams = false

const steps = [
  {
    icon: SearchIcon,
    title: "Pick a tutor",
    description:
      "Compare profiles by rating, price and availability, then pick the fit.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Book a free intro",
    description:
      "Meet your tutor for 20 minutes and talk through your goals — no charge.",
  },
  {
    icon: TrendingUpIcon,
    title: "Start learning",
    description:
      "Weekly 1:1 sessions with progress notes after every single lesson.",
  },
]

const included = [
  "Free 20-minute intro call",
  "Flexible scheduling, 7 days a week",
  "Progress report after every lesson",
  "Switch tutors anytime",
]

function requestHref(subject: Subject) {
  const title = encodeURIComponent(`${subject.name} tutor request`)
  return `mailto:hello@tutorpoint.com?subject=${title}`
}

export function generateStaticParams() {
  return subjects.map((subject) => ({ slug: subject.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const subject = getSubjectBySlug(slug)

  if (!subject) {
    return {}
  }

  return {
    title: `${subject.name} tutors`,
    description: `Book 1:1 ${subject.name.toLowerCase()} lessons with a verified tutor. ${subject.blurb}. ${subject.tutors.toLocaleString("en-US")} tutors from $${subject.price}/hr.`,
  }
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const subject = getSubjectBySlug(slug)

  if (!subject) {
    notFound()
  }

  const Icon = subject.icon
  const related = getRelatedSubjects(subject)
  const mailto = requestHref(subject)

  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          <Link
            href="/subjects"
            className="transition-colors hover:text-foreground"
          >
            Subjects
          </Link>
          <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-foreground">
            {subject.name}
          </span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <Icon className="size-3.5 text-brand" aria-hidden="true" />
              {subject.category}
            </span>

            <h1 className="mt-4 flex flex-wrap items-center gap-3 font-display text-4xl leading-[1.02] tracking-tight sm:gap-4 sm:text-5xl lg:text-6xl">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-sm shadow-brand/30 sm:size-14">
                <Icon className="size-6 sm:size-7" aria-hidden="true" />
              </span>
              {subject.name}
            </h1>

            <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
              {subject.blurb}. Lessons are 1:1 and fully personalised — your
              tutor adapts every session to your goals, level and schedule.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <StarIcon
                  className="size-4 fill-current text-brand"
                  aria-hidden="true"
                />
                <strong className="font-medium text-foreground">
                  {subject.rating.toFixed(1)}
                </strong>
                average rating
              </span>
              <span className="flex items-center gap-1.5">
                <UsersIcon
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <strong className="font-medium text-foreground">
                  {subject.tutors.toLocaleString("en-US")}
                </strong>
                verified tutors
              </span>
              <span className="flex items-center gap-1.5">
                <ClockIcon
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                from
                <strong className="font-medium text-foreground">
                  ${subject.price}
                </strong>
                /hr
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={mailto}
                className={cn(
                  buttonVariants(),
                  "group h-11 w-full gap-1.5 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85 sm:w-auto"
                )}
              >
                Request a tutor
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
                Browse all subjects
              </Link>
            </div>

            <section className="mt-12">
              <h2 className="font-heading text-xl tracking-tight">
                What you can learn
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Typical topics covered in {subject.name.toLowerCase()} lessons.
              </p>
              <ul className="mt-4 flex list-none flex-wrap gap-2">
                {subject.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-sm text-muted-foreground"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-sm">
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm text-muted-foreground">From</span>
                <span className="font-heading text-3xl tracking-tight">
                  ${subject.price}
                </span>
                <span className="text-sm text-muted-foreground">/hour</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                1:1 online lessons, tailored to your level.
              </p>

              <ul className="mt-5 list-none space-y-2.5 text-sm">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <CheckIcon className="size-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={mailto}
                className={cn(
                  buttonVariants(),
                  "mt-6 h-10 w-full rounded-full bg-brand text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85"
                )}
              >
                Request a tutor
              </Link>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Free intro call · Cancel anytime
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-border/60 pt-10">
          <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
            How {subject.name} lessons work
          </h2>
          <ol className="mt-6 grid list-none gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border/70 bg-card p-5"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-brand/10">
                  <step.icon
                    className="size-5 text-foreground"
                    aria-hidden="true"
                  />
                </span>
                <p className="mt-4 text-xs font-medium text-muted-foreground">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 font-heading text-base tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-pretty text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 border-t border-border/60 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
              Related subjects
            </h2>
            <Link
              href="/subjects"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Browse all subjects
              <ArrowRightIcon
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <SubjectCard subject={item} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
