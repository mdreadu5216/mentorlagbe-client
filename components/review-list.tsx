"use client"

import * as React from "react"
import Link from "next/link"
import { BadgeCheckIcon, SearchXIcon } from "lucide-react"

import { Stars } from "@/components/stars"
import { Button } from "@/components/ui/button"
import { reviews } from "@/lib/reviews"
import { cn } from "@/lib/utils"

const ratingFilters = [
  { label: "All ratings", value: 0 },
  { label: "5 stars", value: 5 },
  { label: "4 stars", value: 4 },
  { label: "3 stars", value: 3 },
]

function ReviewList() {
  const [rating, setRating] = React.useState(0)

  const filtered = React.useMemo(() => {
    if (rating === 0) {
      return reviews
    }

    return reviews.filter((review) => review.rating === rating)
  }, [rating])

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {ratingFilters.map((filter) => {
          const isActive = rating === filter.value

          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setRating(filter.value)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                isActive
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border/80 bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="mt-5 text-sm text-muted-foreground">
        Showing {filtered.length} of {reviews.length} reviews
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((review) => (
            <li key={review.id}>
              <article className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5">
                <Stars rating={review.rating} starClassName="size-3.5" />

                <h3 className="mt-3 font-heading text-base tracking-tight">
                  {review.title}
                </h3>
                <blockquote className="mt-2 text-sm text-pretty text-muted-foreground">
                  “{review.quote}”
                </blockquote>

                <div className="mt-auto flex items-center gap-3 border-t border-border/60 pt-4">
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground"
                    aria-hidden="true"
                  >
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-sm font-medium">
                      <span className="truncate">{review.name}</span>
                      {review.verified && (
                        <BadgeCheckIcon
                          className="size-3.5 shrink-0 text-brand"
                          aria-label="Verified learner"
                        />
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <Link
                        href={`/subjects/${review.subjectSlug}`}
                        className="transition-colors hover:text-foreground hover:underline"
                      >
                        {review.subject}
                      </Link>{" "}
                      · {review.date}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 px-6 py-16 text-center">
          <SearchXIcon
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="mt-4 font-medium">No reviews yet</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            There are no {rating}-star reviews at the moment.
          </p>
          <Button
            variant="outline"
            onClick={() => setRating(0)}
            className="mt-5 h-9 rounded-full px-4"
          >
            Show all reviews
          </Button>
        </div>
      )}
    </div>
  )
}

export { ReviewList }
