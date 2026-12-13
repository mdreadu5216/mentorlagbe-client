import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, ChevronRightIcon } from "lucide-react"

import { ReviewList } from "@/components/review-list"
import { Stars } from "@/components/stars"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Read genuine reviews from Tutor Point learners — 4.9 out of 5 from 12,000+ verified lessons across maths, languages, test prep and more.",
}

const distribution = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 13 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
]

export default function ReviewsPage() {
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
            Reviews
          </span>
        </nav>

        <div className="mt-6 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            Reviews
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Real reviews from <span className="text-brand italic">real learners</span>.
          </h1>
          <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            Every review comes from a learner who booked and attended a lesson
            on Tutor Point. No editing, no cherry-picking.
          </p>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-border/70 bg-card p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="font-heading text-5xl tracking-tight">
              4.9
            </p>
            <Stars rating={5} className="mt-2" starClassName="size-5" />
            <p className="mt-2 text-sm text-muted-foreground">
              from 12,000+ verified reviews
            </p>
          </div>

          <dl className="w-full space-y-2">
            {distribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <dt className="w-12 shrink-0 text-muted-foreground">
                  {row.stars} star
                </dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <span
                      className="block h-full rounded-full bg-brand"
                      style={{ width: `${row.percent}%` }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="w-8 text-right text-muted-foreground tabular-nums">
                    {row.percent}%
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10">
          <h2 className="font-heading text-xl tracking-tight sm:text-2xl">
            What learners say
          </h2>
          <div className="mt-4">
            <ReviewList />
          </div>
        </div>

        <section className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-12 text-center text-brand-foreground sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full border border-brand-foreground/10"
            />

            <h2 className="font-display text-2xl tracking-tight text-balance sm:text-3xl">
              Ready to write your own review?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pretty text-brand-foreground/75 sm:text-base">
              Book a free intro call with a verified tutor and see the
              difference for yourself.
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
