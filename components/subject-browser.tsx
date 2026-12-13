"use client"

import * as React from "react"
import { SearchIcon, SearchXIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SubjectCard } from "@/components/subject-card"
import { subjects, subjectCategories } from "@/lib/subjects"
import { cn } from "@/lib/utils"

type Category = (typeof subjectCategories)[number]

function SubjectBrowser() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<Category>("All")

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase()

    return subjects.filter((subject) => {
      const matchesCategory =
        category === "All" || subject.category === category
      const matchesQuery =
        needle === "" ||
        `${subject.name} ${subject.category} ${subject.blurb}`
          .toLowerCase()
          .includes(needle)

      return matchesCategory && matchesQuery
    })
  }, [query, category])

  const hasFilters = query.trim() !== "" || category !== "All"

  function resetFilters() {
    setQuery("")
    setCategory("All")
  }

  return (
    <div>
      <h2 className="sr-only">All subjects</h2>
      <div className="relative">
        <SearchIcon
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search subjects — maths, IELTS, guitar…"
          aria-label="Search subjects"
          className="h-12 rounded-full pr-12 pl-12 text-base shadow-sm [&::-webkit-search-cancel-button]:appearance-none"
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
          ? `${results.length} ${results.length === 1 ? "subject" : "subjects"} found`
          : `${subjects.length} popular subjects`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((subject) => (
            <li key={subject.slug}>
              <SubjectCard subject={subject} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 px-6 py-16 text-center">
          <SearchXIcon
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="mt-4 font-medium">No subjects found</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Try a different keyword, or clear your filters to see every subject.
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

export { SubjectBrowser }
