"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  ChevronDownIcon,
  GraduationCapIcon,
  SearchIcon,
} from "lucide-react"

import { getSubjectBySlug, subjects } from "@/lib/subjects"

const levels = [
  { value: "any", label: "Any level" },
  { value: "starter", label: "Just starting" },
  { value: "foundation", label: "Building basics" },
  { value: "exam", label: "Exam prep" },
  { value: "advanced", label: "Advanced" },
]

const popular = ["mathematics", "ielts", "programming"]

function HeroSearch() {
  const router = useRouter()
  const [subject, setSubject] = React.useState("")
  const [level, setLevel] = React.useState("any")

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const params = new URLSearchParams()
    if (subject !== "" && subject !== "any") params.set("subject", subject)
    if (level !== "any") params.set("level", level)

    const query = params.toString()
    router.push(query === "" ? "/find-a-tutor" : `/find-a-tutor?${query}`)
  }

  return (
    <div className="mt-8">
      <form
        onSubmit={onSubmit}
        className="rounded-[1.35rem] border border-border/70 bg-card/70 p-2 shadow-2xl shadow-black/20 backdrop-blur"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 py-2">
            <SearchIcon
              className="size-4 shrink-0 text-brand"
              aria-hidden="true"
            />
            <label htmlFor="hero-subject" className="sr-only">
              What do you want to learn?
            </label>
            <select
              id="hero-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-sm font-medium outline-none"
            >
              <option value="">What do you want to learn?</option>
              <option value="any">Any subject</option>
              {subjects.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              className="pointer-events-none absolute right-3 size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </div>

          <span
            className="hidden h-8 w-px shrink-0 bg-border sm:block"
            aria-hidden="true"
          />

          <div className="relative flex items-center gap-2.5 rounded-xl px-3 py-2 sm:w-44">
            <GraduationCapIcon
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="hero-level" className="sr-only">
              Current level
            </label>
            <select
              id="hero-level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-sm outline-none"
            >
              {levels.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              className="pointer-events-none absolute right-3 size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </div>

          <button
            type="submit"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 transition-colors hover:bg-brand/85"
          >
            Find a tutor
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span>Popular right now:</span>
        {popular.map((slug) => {
          const item = getSubjectBySlug(slug)
          if (!item) return null

          return (
            <Link
              key={slug}
              href={`/find-a-tutor?subject=${slug}`}
              className="rounded-full border border-border/60 px-2.5 py-0.5 text-foreground/80 transition-colors hover:border-brand/50 hover:text-brand"
            >
              {item.name}
            </Link>
          )
        })}
        <Link
          href="/fit"
          className="ml-auto hidden items-center gap-1 text-foreground/80 underline-offset-4 hover:text-brand hover:underline sm:inline-flex"
        >
          Not sure where to start? Take the fit test
          <ArrowRightIcon className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export { HeroSearch }
