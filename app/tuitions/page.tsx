import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, FilterIcon, SearchIcon } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { TuitionCard } from "@/components/tuition/tuition-card"
import { buttonVariants } from "@/components/ui/button"
import { buildQuery, serverRequest } from "@/lib/api"
import type { Pagination, Tuition } from "@/lib/types"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Browse tuitions",
  description:
    "Search admin-approved tuition batches by subject, class level and Online/Offline mode. Compare monthly fees and apply in minutes.",
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

const classLevels = ["HSC", "Admission", "Class 9-10", "Class 8", "Beginner", "IELTS", "University", "All levels"]

export default async function TuitionsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams

  const filters = {
    q: first(params.q) ?? "",
    subject: first(params.subject) ?? "",
    classLevel: first(params.classLevel) ?? "",
    mode: first(params.mode) ?? "",
    sort: first(params.sort) ?? "newest",
    page: Number(first(params.page) ?? 1) || 1,
  }

  const query = buildQuery({
    q: filters.q,
    subject: filters.subject,
    classLevel: filters.classLevel,
    mode: filters.mode,
    sort: filters.sort,
    page: filters.page,
    limit: 9,
  })

  const [list, facets] = await Promise.all([
    serverRequest<{ items: Tuition[]; pagination: Pagination }>(`/tuitions${query}`),
    serverRequest<{ subjects: string[]; classLevels: string[] }>("/tuitions/facets"),
  ])

  const items = list?.items ?? []
  const pagination = list?.pagination ?? { page: 1, limit: 9, total: 0, pages: 1 }
  const subjects = facets?.subjects ?? []
  const levels = facets?.classLevels?.length ? facets.classLevels : classLevels
  const hasFilters = Boolean(
    filters.q || filters.subject || filters.classLevel || filters.mode || filters.sort !== "newest"
  )

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Browse tuitions"
        title={
          <>
            Approved batches,{" "}
            <span className="italic text-brand">filtered your way</span>
          </>
        }
        description="Search runs on the server against MongoDB, so every result is an approved and active batch. Filter by subject, class level or mode."
      />

      <form
        method="get"
        action="/tuitions"
        className="mt-8 rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">Search by title or subject</span>
            <input
              type="search"
              name="q"
              defaultValue={filters.q}
              placeholder="Search title, subject or tutor"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
            />
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
            <span className="sr-only">Subject</span>
            <select
              name="subject"
              defaultValue={filters.subject}
              className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm outline-none"
            >
              <option value="">All subjects</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
            <span className="sr-only">Class level</span>
            <select
              name="classLevel"
              defaultValue={filters.classLevel}
              className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm outline-none"
            >
              <option value="">All class levels</option>
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
            <span className="sr-only">Mode</span>
            <select
              name="mode"
              defaultValue={filters.mode}
              className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm outline-none"
            >
              <option value="">Any mode</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </label>

          <button
            type="submit"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 justify-center gap-2 rounded-xl px-5 text-sm font-medium"
            )}
          >
            <FilterIcon className="size-4" aria-hidden="true" />
            Apply
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <label className="flex items-center gap-2">
            Sort by
            <select
              name="sort"
              defaultValue={filters.sort}
              className="cursor-pointer rounded-full border border-border/70 bg-background px-2.5 py-1 text-xs"
            >
              <option value="newest">Newest first</option>
              <option value="fee-asc">Fee: low to high</option>
              <option value="fee-desc">Fee: high to low</option>
            </select>
          </label>

          {hasFilters ? (
            <Link href="/tuitions" className="font-medium text-brand hover:text-foreground">
              Clear all filters
            </Link>
          ) : null}
        </div>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{pagination.total}</span> approved{" "}
          {pagination.total === 1 ? "batch" : "batches"}
          {filters.q ? (
            <>
              {" "}for <span className="font-medium text-foreground">“{filters.q}”</span>
            </>
          ) : null}
        </p>
        <p className="text-sm text-muted-foreground">
          Page {pagination.page} of {pagination.pages}
        </p>
      </div>

      {items.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((tuition) => (
            <TuitionCard key={tuition.id} tuition={tuition} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="font-heading text-2xl">No tuitions matched that search.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Try a different subject or class level. New batches are approved every day, so it is
            worth checking again.
          </p>
          <Link
            href="/tuitions"
            className={cn(buttonVariants({ variant: "outline" }), "mt-5 h-10 rounded-full px-5")}
          >
            Reset filters
          </Link>
        </div>
      )}

      {pagination.pages > 1 ? (
        <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
          <Link
            href={`/tuitions${buildQuery({
              q: filters.q,
              subject: filters.subject,
              classLevel: filters.classLevel,
              mode: filters.mode,
              sort: filters.sort,
              page: Math.max(1, pagination.page - 1),
            })}`}
            aria-disabled={pagination.page === 1}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 gap-1.5 rounded-full px-4",
              pagination.page === 1 && "pointer-events-none opacity-40"
            )}
          >
            <ArrowLeftIcon className="size-3.5" />
            Previous
          </Link>

          {Array.from({ length: pagination.pages }).map((_, index) => {
            const page = index + 1

            return (
              <Link
                key={page}
                href={`/tuitions${buildQuery({
                  q: filters.q,
                  subject: filters.subject,
                  classLevel: filters.classLevel,
                  mode: filters.mode,
                  sort: filters.sort,
                  page,
                })}`}
                aria-current={page === pagination.page ? "page" : undefined}
                className={cn(
                  "grid size-9 place-items-center rounded-full border border-border/70 text-sm transition-colors hover:border-brand/50",
                  page === pagination.page && "bg-foreground text-background"
                )}
              >
                {page}
              </Link>
            )
          })}

          <Link
            href={`/tuitions${buildQuery({
              q: filters.q,
              subject: filters.subject,
              classLevel: filters.classLevel,
              mode: filters.mode,
              sort: filters.sort,
              page: Math.min(pagination.pages, pagination.page + 1),
            })}`}
            aria-disabled={pagination.page === pagination.pages}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 gap-1.5 rounded-full px-4",
              pagination.page === pagination.pages && "pointer-events-none opacity-40"
            )}
          >
            Next
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </nav>
      ) : null}
    </div>
  )
}
