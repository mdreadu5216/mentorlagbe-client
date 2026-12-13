import Link from "next/link"
import { ArrowRightIcon, BadgeCheckIcon, SparklesIcon, StarIcon } from "lucide-react"

import { TutorPhoto } from "@/components/tutor-photo"
import { buttonVariants } from "@/components/ui/button"
import { getSubjectBySlug } from "@/lib/subjects"
import type { Tutor } from "@/lib/tutors"
import { cn } from "@/lib/utils"

function TutorCard({ tutor }: { tutor: Tutor }) {
  const subjectLinks = tutor.subjects.flatMap((slug) => {
    const subject = getSubjectBySlug(slug)
    return subject ? [subject] : []
  })

  const mailto = `mailto:hello@tutorpoint.com?subject=${encodeURIComponent(
    `Intro lesson with ${tutor.name}`
  )}`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-2xl hover:shadow-black/20">
      <div className="relative aspect-[5/4] overflow-hidden bg-muted">
        <TutorPhoto
          tutor={tutor}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="scale-[1.01] saturate-[0.92] transition-transform duration-500 group-hover:scale-[1.06]"
        />

        {/* Colour grade + scrim so the photo sits inside the deep green palette
            and the pills stay readable. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[oklch(0.17_0.02_162)] via-[oklch(0.17_0.02_162_/_0.45)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand/15 mix-blend-soft-light"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 ring-1 ring-white/5 ring-inset"
        />

        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur">
          {tutor.topRated ? (
            <>
              <SparklesIcon
                className="size-3 text-brand"
                aria-hidden="true"
              />
              Top rated
            </>
          ) : tutor.verified ? (
            <>
              <BadgeCheckIcon
                className="size-3 text-brand"
                aria-hidden="true"
              />
              Verified
            </>
          ) : (
            <>
              <SparklesIcon
                className="size-3 text-brand"
                aria-hidden="true"
              />
              Rising talent
            </>
          )}
        </span>

        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2 py-1 text-[0.65rem] font-semibold text-white backdrop-blur">
          <StarIcon
            className="size-3 fill-current text-brand"
            aria-hidden="true"
          />
          {tutor.rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="flex items-center gap-1.5 font-sans text-base font-semibold tracking-tight">
          <span className="truncate">{tutor.name}</span>
          {tutor.verified && (
            <BadgeCheckIcon
              className="size-4 shrink-0 text-brand"
              aria-label="Verified tutor"
            />
          )}
        </h3>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {tutor.headline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {subjectLinks.map((subject) => (
            <Link
              key={subject.slug}
              href={`/subjects/${subject.slug}`}
              className="rounded-full border border-border/70 px-2.5 py-0.5 text-[0.7rem] text-muted-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              {subject.name}
            </Link>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/60 pt-4">
          <div>
            <p>
              <span className="font-display text-2xl leading-none tracking-tight">
                ${tutor.price}
              </span>
              <span className="text-xs text-muted-foreground">/hr</span>
            </p>
            <p className="mt-1 text-[0.7rem] text-muted-foreground">
              {tutor.reviewCount} reviews · {tutor.lessons.toLocaleString("en-US")} lessons
            </p>
          </div>

          <a
            href={mailto}
            className={cn(
              buttonVariants({ size: "sm" }),
              "group/cta h-9 gap-1 rounded-full bg-brand px-3.5 text-xs font-semibold text-brand-foreground shadow-sm shadow-brand/25 hover:bg-brand/85"
            )}
          >
            Book intro
            <ArrowRightIcon
              className="size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  )
}

export { TutorCard }
