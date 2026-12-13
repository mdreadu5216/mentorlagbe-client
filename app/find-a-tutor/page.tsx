import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  SparklesIcon,
} from "lucide-react"

import { TutorBrowser } from "@/components/tutor-browser"
import { buttonVariants } from "@/components/ui/button"
import { getSubjectBySlug } from "@/lib/subjects"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Find a tutor",
  description:
    "Browse 12,000+ verified 1:1 tutors on Tutor Point. Compare ratings, subjects, levels and hourly rates, then book a free intro call.",
}

type FindATutorPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function FindATutorPage({
  searchParams,
}: FindATutorPageProps) {
  const params = await searchParams
  const rawSubject = Array.isArray(params.subject)
    ? params.subject[0]
    : params.subject
  const rawLevel = Array.isArray(params.level) ? params.level[0] : params.level

  const subject = rawSubject ? getSubjectBySlug(rawSubject) : undefined
  const initialQuery =
    subject?.name ?? (typeof rawSubject === "string" ? rawSubject : "")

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
            Find a tutor
          </span>
        </nav>

        <div className="mt-6 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <SparklesIcon className="size-3.5 text-brand" aria-hidden="true" />
            12,000+ verified tutors
          </span>

          <h1 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Find your <span className="text-brand italic">tutor</span>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Every tutor is interviewed and reviewed by real learners. Compare
            profiles, pick a fit, and book a free 20-minute intro call.
          </p>
        </div>

        <div className="mt-8">
          <TutorBrowser initialQuery={initialQuery} initialLevel={rawLevel} />
        </div>

        <section className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card px-6 py-12 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand/20 blur-3xl"
            />

            <span className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-sm shadow-brand/30">
              <GraduationCapIcon className="size-5" aria-hidden="true" />
            </span>

            <h2 className="mt-4 font-display text-2xl tracking-tight text-balance sm:text-3xl">
              Are you a great teacher?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pretty text-muted-foreground sm:text-base">
              Join Tutor Point, set your own rate and schedule, and teach
              learners from around the world.
            </p>

            <Link
              href="mailto:hello@tutorpoint.com?subject=Become%20a%20tutor"
              className={cn(
                buttonVariants(),
                "group mt-6 inline-flex h-11 gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85"
              )}
            >
              Become a tutor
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
