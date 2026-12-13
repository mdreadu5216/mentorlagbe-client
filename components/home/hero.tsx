import { ArrowRightIcon, BadgeCheckIcon, SearchIcon, SparklesIcon, StarIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const trustAvatars = [
  "/tutors/ayesha-rahman.jpg",
  "/tutors/ravi-menon.jpg",
  "/tutors/priya-nair.jpg",
  "/tutors/sofia-martinez.jpg",
]

export function Hero({ subjects }: { subjects: string[] }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[38rem] rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 left-[-15%] size-[32rem] rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pt-20 lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            <SparklesIcon className="size-3.5 text-brand" aria-hidden="true" />
            Smart tuition &amp; mentorship
          </p>

          <h1 className="mt-6 font-display text-[2.9rem] leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]">
            The right{" "}
            <span className="relative inline-block text-brand">
              mentor
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                className="absolute -bottom-1 left-0 w-full text-brand/40"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8C50 2 120 2 198 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            changes everything.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Browse verified tutor batches for HSC, admission, IELTS and university courses.
            Compare monthly fees, apply in minutes and track every application from one calm
            dashboard.
          </p>

          <form
            action="/tuitions"
            method="get"
            className="mt-8 rounded-2xl border border-border/70 bg-card/90 p-2 shadow-xl shadow-foreground/5 backdrop-blur"
          >
            <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr_auto]">
              <label className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-2.5">
                <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="sr-only">Search tuition title or subject</span>
                <input
                  type="search"
                  name="q"
                  placeholder="Math, IELTS, programming…"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
                />
              </label>

              <label className="flex min-w-0 items-center gap-2 rounded-xl border-t border-border/60 px-3 py-2.5 sm:border-t-0 sm:border-l">
                <span className="sr-only">Subject</span>
                <select
                  name="subject"
                  defaultValue=""
                  className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm text-muted-foreground outline-none"
                >
                  <option value="">All subjects</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 justify-center gap-2 rounded-xl px-5 text-sm font-medium"
                )}
              >
                Find a batch
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {trustAvatars.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element -- local avatar assets
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="size-8 rounded-full border-2 border-background object-cover"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <StarIcon className="size-3.5 fill-brand text-brand" aria-hidden="true" />
                  4.9
                </span>{" "}
                from 120+ student reviews
              </p>
            </div>

            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <BadgeCheckIcon className="size-4 text-brand" aria-hidden="true" />
              Every post is admin-approved
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-6 -left-6 hidden size-24 rounded-full border border-dashed border-brand/40 sm:block"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-muted shadow-2xl shadow-foreground/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- local tutor portrait */}
            <img
              src="/tutors/ayesha-rahman.jpg"
              alt="Ayesha Rahman, a verified MentorLagbe mathematics tutor"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-5 pt-16">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                Pro tutor
              </p>
              <p className="mt-1 font-heading text-2xl text-white">Ayesha Rahman</p>
              <p className="text-sm text-white/80">HSC higher maths · 8 years coaching</p>
            </div>
          </div>

          <div className="absolute -right-4 -bottom-6 w-[13.5rem] rounded-2xl border border-border/70 bg-card p-3.5 shadow-xl shadow-foreground/10 sm:-right-8">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-full bg-brand/15 text-brand">
                <BadgeCheckIcon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold">Application accepted</p>
                <p className="text-[0.68rem] text-muted-foreground">Tanvir → Ayesha&apos;s batch</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <span className="block h-full w-4/5 rounded-full bg-brand" />
            </div>
          </div>

          <div className="absolute -top-4 -right-2 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-xl shadow-foreground/10 sm:-right-6">
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Monthly from
            </p>
            <p className="font-heading text-2xl">৳1,800</p>
          </div>
        </div>
      </div>
    </section>
  )
}
