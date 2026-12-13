import type { Metadata } from "next"
import Link from "next/link"
import {
  ChevronRightIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react"

import { FitTest } from "@/components/fit-test"

export const metadata: Metadata = {
  title: "The fit test",
  description:
    "Answer four questions and get a tutor shortlist scored on subject, level, schedule and teaching style. Takes about 60 seconds — no sign-up.",
}

const promises = [
  { icon: ClockIcon, label: "60 seconds, no sign-up" },
  { icon: ShieldCheckIcon, label: "Every tutor verified" },
  { icon: SparklesIcon, label: "You see the reasoning" },
]

export default function FitPage() {
  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[130px]"
      />

      <section className="mx-auto w-full max-w-6xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-foreground">
            Fit test
          </span>
        </nav>

        <div className="mt-8 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <SparklesIcon className="size-3.5 text-brand" aria-hidden="true" />
            The fit test
          </span>

          <h1 className="mt-5 font-display text-4xl leading-[1.0] tracking-tight sm:text-5xl lg:text-6xl">
            Four questions.{" "}
            <span className="text-brand italic">One tutor</span> who gets you.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Filters find people who teach your subject. This finds the person
            whose level, hours and teaching style actually match how you learn.
          </p>

          <ul className="mt-6 flex list-none flex-wrap gap-x-6 gap-y-2">
            {promises.map((promise) => (
              <li
                key={promise.label}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <promise.icon className="size-3.5 text-brand" aria-hidden="true" />
                {promise.label}
              </li>
            ))}
          </ul>
        </div>

        <FitTest />

        <p className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
          Scores are guidance, not a judgement. Every tutor offers a free
          20-minute intro call, so the real test costs you nothing.
        </p>
      </section>
    </main>
  )
}
