import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  ChevronRightIcon,
  MailIcon,
  SparklesIcon,
} from "lucide-react"

import { SubjectBrowser } from "@/components/subject-browser"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "Browse 180+ subjects on Tutor Point — academic, languages, test prep, tech and creative arts. Find a verified tutor from $16/hr.",
}

export default function SubjectsPage() {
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
            Subjects
          </span>
        </nav>

        <div className="mt-6 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <SparklesIcon className="size-3.5 text-brand" aria-hidden="true" />
            40+ subjects · 12,000+ verified tutors
          </span>

          <h1 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Browse <span className="text-brand italic">subjects</span>
          </h1>
          <p className="mt-3 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            From algebra to guitar — pick a subject and we&apos;ll match you
            with a tutor who fits your goals and schedule.
          </p>
        </div>

        <div className="mt-8">
          <SubjectBrowser />
        </div>

        <section className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-12 text-center text-brand-foreground sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full border border-brand-foreground/10"
            />

            <span className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-brand-foreground/15 text-brand-foreground">
              <MailIcon className="size-5" aria-hidden="true" />
            </span>

            <h2 className="mt-4 font-display text-2xl tracking-tight text-balance sm:text-3xl">
              Can&apos;t find your subject?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pretty text-brand-foreground/75 sm:text-base">
              Tell us what you want to learn and we&apos;ll find a qualified
              tutor for you — usually within 24 hours.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="mailto:hello@tutorpoint.com?subject=Subject%20request"
                className={cn(
                  buttonVariants(),
                  "group h-10 w-full gap-1.5 rounded-full bg-brand-foreground px-5 text-sm font-semibold text-brand hover:bg-brand-foreground/90 sm:w-auto"
                )}
              >
                Request a subject
                <ArrowRightIcon
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="mailto:hello@tutorpoint.com"
                className="text-sm text-brand-foreground/80 underline-offset-4 transition-colors hover:text-brand-foreground hover:underline"
              >
                or email hello@tutorpoint.com
              </Link>
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}
