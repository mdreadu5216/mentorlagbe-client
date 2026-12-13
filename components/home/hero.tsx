import Link from "next/link"
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CalendarCheckIcon,
  StarIcon,
  TrendingUpIcon,
} from "lucide-react"

import { HeroSearch } from "@/components/home/hero-search"
import { TutorPhoto } from "@/components/tutor-photo"
import { buttonVariants } from "@/components/ui/button"
import { getTutorBySlug, tutors } from "@/lib/tutors"
import { cn } from "@/lib/utils"

const featured = getTutorBySlug("emily-carter") ?? tutors[0]

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 -z-10 size-[38rem] rounded-full bg-brand/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 -z-10 size-[30rem] rounded-full bg-brand/8 blur-[110px]"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-16 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-8 lg:px-8 lg:pt-20 lg:pb-28">
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            Trusted by 12,000+ learners
          </span>

          <h1 className="mt-6 font-display text-[2.9rem] leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]">
            Learning <span className="text-brand italic">clicks</span> when the
            tutor <span className="text-brand italic">fits</span>.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tutor Point matches you with vetted, friendly tutors for one-on-one
            lessons — online or in person. Book a free intro call and learn at
            your own pace.
          </p>

          <HeroSearch />

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {tutors.slice(0, 4).map((tutor) => (
                  <span
                    key={tutor.slug}
                    className="relative block size-8 overflow-hidden rounded-full border-2 border-background bg-brand/15"
                  >
                    <TutorPhoto tutor={tutor} sizes="32px" decorative />
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-brand">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon
                      key={index}
                      className="size-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1.5 text-xs font-semibold text-foreground">
                    4.8
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  from 12,000+ verified learners
                </p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarCheckIcon className="size-4 text-brand" aria-hidden="true" />
              Free 20-min intro call
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2 text-center">
            <Link
              href="/sign-in"
              className={cn(
                buttonVariants(),
                "group h-11 gap-1.5 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85"
              )}
            >
              Get started
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <p className="text-xs text-muted-foreground">
              Sign in or create a free account — takes under a minute.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] pt-6 pb-8 lg:max-w-[27rem]">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-16 bottom-12 -z-10 rounded-[3rem] bg-brand/20 blur-3xl"
          />

          <div className="animate-float-slow absolute -top-2 right-0 z-20 flex items-center gap-2.5 rounded-2xl border border-border/70 bg-card/95 px-3.5 py-2.5 shadow-xl shadow-black/20 backdrop-blur">
            <span className="flex size-8 items-center justify-center rounded-full bg-brand/15 text-brand">
              <StarIcon className="size-4 fill-current" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs leading-none font-semibold">
                4.9<span className="text-muted-foreground">/5</span>
              </p>
              <p className="mt-1 text-[0.6rem] tracking-[0.14em] text-muted-foreground uppercase">
                Tutor rating
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-2xl shadow-black/40">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <TutorPhoto
                tutor={featured}
                sizes="(max-width: 1024px) 90vw, 27rem"
                preload
                className="saturate-[0.94]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[oklch(0.14_0.02_162)] via-[oklch(0.14_0.02_162_/_0.3)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-brand/15 mix-blend-soft-light"
              />

              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur">
                <span className="size-1.5 rounded-full bg-brand" />
                Online now
              </span>

              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 font-sans text-sm font-semibold text-white">
                      <span className="truncate">{featured.name}</span>
                      <BadgeCheckIcon
                        className="size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="mt-0.5 truncate text-xs text-white/60">
                      {featured.headline}
                    </p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="font-display text-xl text-white">
                      ${featured.price}
                    </span>
                    <span className="text-[0.65rem] text-white/60">/hr</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-float absolute top-[34%] -left-5 z-20 hidden w-44 rounded-2xl border border-border/70 bg-card/95 px-4 py-3 shadow-xl shadow-black/20 backdrop-blur sm:block">
            <div className="flex items-center gap-1.5">
              <TrendingUpIcon className="size-3.5 text-brand" aria-hidden="true" />
              <p className="font-display text-2xl leading-none">
                98<span className="text-sm text-muted-foreground">%</span>
              </p>
            </div>
            <p className="mt-1.5 text-[0.7rem] leading-snug text-muted-foreground">
              of learners improve within six weeks
            </p>
            <svg
              viewBox="0 0 100 28"
              className="mt-2 h-6 w-full text-brand"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 23 L16 19 L31 21 L46 13 L61 15 L76 8 L99 3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <Link
            href="/find-a-tutor?subject=english"
            className="absolute -right-2 bottom-0 z-20 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/95 px-3.5 py-2 text-xs font-medium shadow-xl shadow-black/20 backdrop-blur transition-colors hover:border-brand/50 hover:text-brand"
          >
            <CalendarCheckIcon className="size-4 text-brand" aria-hidden="true" />
            Book a trial lesson
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export { Hero }
