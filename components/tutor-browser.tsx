"use client"

import * as React from "react"
import {
  ChevronDownIcon,
  GraduationCapIcon,
  SearchIcon,
  SearchXIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TutorCard } from "@/components/tutor-card"
import { levelLabels } from "@/lib/fit"
import { getSubjectBySlug, subjectCategories } from "@/lib/subjects"
import { tutors, type TutorLevel } from "@/lib/tutors"
import { cn } from "@/lib/utils"

type Category = (typeof subjectCategories)[number]
type Level = TutorLevel | "any"

const levelOptions = Object.entries(levelLabels) as Array<[TutorLevel, string]>

function isLevel(value: string | undefined): value is TutorLevel {
  return value !== undefined && value in levelLabels
}

type TutorBrowserProps = {
  initialQuery?: string
  initialLevel?: string
}

function TutorBrowser({ initialQuery = "", initialLevel }: TutorBrowserProps) {
  const [query, setQuery] = React.useState(initialQuery)
  const [category, setCategory] = React.useState<Category>("All")
  const [level, setLevel] = React.useState<Level>(
    isLevel(initialLevel) ? initialLevel : "any"
  )

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase()

    return tutors.filter((tutor) => {
      const subjectNames = tutor.subjects.flatMap((slug) => {
        const subject = getSubjectBySlug(slug)
        return subject ? [subject.name] : []
      })

      const matchesCategory =
        category === "All" ||
        tutor.subjects.some(
          (slug) => getSubjectBySlug(slug)?.category === category
        )

      const matchesLevel = level === "any" || tutor.levels.includes(level)

      const haystack = [
        tutor.name,
        tutor.headline,
        tutor.country,
        ...tutor.languages,
        ...subjectNames,
      ]
        .join(" ")
        .toLowerCase()

      return (
        matchesCategory &&
        matchesLevel &&
        (needle === "" || haystack.includes(needle))
      )
    })
  }, [query, category, level])

  const hasFilters = query.trim() !== "" || category !== "All" || level !== "any"

  function resetFilters() {
    setQuery("")
    setCategory("All")
    setLevel("any")
  }

  return (
    <div>
      <h2 className="sr-only">Tutor results</h2>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tutors by name or subject…"
            aria-label="Search tutors"
            className="h-12 rounded-full border-border/80 pr-12 pl-12 text-base shadow-sm [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query !== "" && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <XIcon className="size-4" />
            </button>
          )}
        </div>

        <div className="relative sm:w-56">
          <GraduationCapIcon
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-brand"
            aria-hidden="true"
          />
          <label htmlFor="level-filter" className="sr-only">
            Filter by level
          </label>
          <select
            id="level-filter"
            value={level}
            onChange={(event) => setLevel(event.target.value as Level)}
            className="h-12 w-full appearance-none rounded-full border border-border/80 bg-background pr-10 pl-10 text-sm shadow-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="any">Any level</option>
            {levelOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {subjectCategories.map((item) => {
          const isActive = category === item

          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                isActive
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border/80 bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="mt-5 text-sm text-muted-foreground">
        {hasFilters
          ? `${results.length} ${results.length === 1 ? "tutor" : "tutors"} found`
          : `${tutors.length} tutors available`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tutor) => (
            <li key={tutor.slug}>
              <TutorCard tutor={tutor} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 px-6 py-16 text-center">
          <SearchXIcon
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="mt-4 font-medium">No tutors found</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Try a different name, subject or level, or clear your filters to see
            every tutor.
          </p>
          <Button
            variant="outline"
            onClick={resetFilters}
            className="mt-5 h-9 rounded-full px-4"
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  )
}

export { TutorBrowser }
