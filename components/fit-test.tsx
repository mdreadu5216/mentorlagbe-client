"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  BlocksIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CheckIcon,
  CoffeeIcon,
  ClockIcon,
  MessagesSquareIcon,
  RotateCcwIcon,
  SparklesIcon,
  StarIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react"

import { TutorPhoto } from "@/components/tutor-photo"
import { buttonVariants } from "@/components/ui/button"
import {
  getFitVerdict,
  levelLabels,
  scoreTutors,
  slotLabels,
  styleLabels,
  type FitAnswers,
} from "@/lib/fit"
import { subjects } from "@/lib/subjects"
import type { Tutor } from "@/lib/tutors"
import { cn } from "@/lib/utils"

type AnswerKey = keyof FitAnswers

type Option = {
  value: string
  label: string
  description?: string
  icon?: LucideIcon
}

const steps: Array<{
  key: AnswerKey
  eyebrow: string
  question: string
  hint: string
}> = [
  {
    key: "subject",
    eyebrow: "Subject",
    question: "What do you want to learn?",
    hint: "Pick one to start — you can add more later.",
  },
  {
    key: "level",
    eyebrow: "Level",
    question: "Where are you right now?",
    hint: "No wrong answer. This just sets the starting line.",
  },
  {
    key: "slot",
    eyebrow: "Schedule",
    question: "When does a good week fit?",
    hint: "We will only show tutors who tend to be free then.",
  },
  {
    key: "style",
    eyebrow: "Teaching style",
    question: "How do you like to learn?",
    hint: "Think about the last time something genuinely clicked.",
  },
]

const levelOptions: Option[] = [
  {
    value: "starter",
    label: levelLabels.starter,
    description: "New to it, building confidence first",
    icon: SparklesIcon,
  },
  {
    value: "foundation",
    label: levelLabels.foundation,
    description: "Know some of it, want solid ground",
    icon: BlocksIcon,
  },
  {
    value: "exam",
    label: levelLabels.exam,
    description: "A test or deadline is coming up",
    icon: CalendarDaysIcon,
  },
  {
    value: "advanced",
    label: levelLabels.advanced,
    description: "Comfortable, aiming for top marks",
    icon: ZapIcon,
  },
]

const slotOptions: Option[] = [
  {
    value: "weekday-evening",
    label: slotLabels["weekday-evening"],
    description: "After school or work",
    icon: ClockIcon,
  },
  {
    value: "weekend-morning",
    label: slotLabels["weekend-morning"],
    description: "Slow starts, Saturday coffee",
    icon: CoffeeIcon,
  },
  {
    value: "lunchtime",
    label: slotLabels.lunchtime,
    description: "A focused midday break",
    icon: CalendarDaysIcon,
  },
  {
    value: "flexible",
    label: slotLabels.flexible,
    description: "I need a tutor who rolls with it",
    icon: RotateCcwIcon,
  },
]

const styleOptions: Option[] = [
  {
    value: "structured",
    label: styleLabels.structured,
    description: "Clear steps, notes and homework",
    icon: BookOpenIcon,
  },
  {
    value: "challenge",
    label: styleLabels.challenge,
    description: "Hard problems and honest feedback",
    icon: ZapIcon,
  },
  {
    value: "conversation",
    label: styleLabels.conversation,
    description: "Talk it through until it clicks",
    icon: MessagesSquareIcon,
  },
  {
    value: "project",
    label: styleLabels.project,
    description: "Learn by shipping something real",
    icon: BlocksIcon,
  },
]

function optionsFor(key: AnswerKey): Option[] {
  if (key === "level") return levelOptions
  if (key === "slot") return slotOptions
  if (key === "style") return styleOptions

  return subjects.map((subject) => ({
    value: subject.slug,
    label: subject.name,
    description: `${subject.tutors.toLocaleString("en-US")} tutors`,
    icon: subject.icon,
  }))
}

function describe(key: AnswerKey, value: string | undefined) {
  if (!value) return undefined
  if (key === "subject") {
    return subjects.find((subject) => subject.slug === value)?.name
  }
  if (key === "level") return levelLabels[value as FitAnswers["level"]]
  if (key === "slot") return slotLabels[value as FitAnswers["slot"]]
  return styleLabels[value as FitAnswers["style"]]
}

function FitTest() {
  const [step, setStep] = React.useState(0)
  const [answers, setAnswers] = React.useState<
    Partial<Record<AnswerKey, string>>
  >({})

  const isComplete =
    answers.subject !== undefined &&
    answers.level !== undefined &&
    answers.slot !== undefined &&
    answers.style !== undefined

  const matches = React.useMemo(() => {
    if (!isComplete) return []
    return scoreTutors(answers as FitAnswers)
  }, [answers, isComplete])

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft" || event.key === "Backspace") {
        if (step > 0 && step < 4) {
          event.preventDefault()
          setStep((current) => Math.max(0, current - 1))
        }
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [step])

  function select(value: string) {
    const key = steps[Math.min(step, 3)]?.key
    if (!key) return

    setAnswers((previous) => ({ ...previous, [key]: value }))
    setStep((current) => (current >= 3 ? 4 : current + 1))
  }

  function restart() {
    setAnswers({})
    setStep(0)
  }

  if (step === 4 && isComplete) {
    return (
      <Results
        answers={answers as FitAnswers}
        matches={matches}
        onEdit={() => setStep(0)}
        onRestart={restart}
      />
    )
  }

  const current = steps[step]
  const options = optionsFor(current.key)
  const selected = answers[current.key]

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
      <div className="rounded-[2rem] border border-border/70 bg-card/60 p-2 shadow-2xl shadow-black/10">
        <div className="rounded-[1.6rem] border border-border/40 bg-background/60 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Step {step + 1} of 4
            </p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {steps.map((item, index) => (
                <span
                  key={item.key}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index <= step ? "w-7 bg-brand" : "w-3 bg-muted"
                  )}
                />
              ))}
            </div>
          </div>

          <div key={step} className="animate-rise mt-8">
            <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              {current.question}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{current.hint}</p>

            <div
              className={cn(
                "mt-7 grid gap-2.5",
                current.key === "subject"
                  ? "grid-cols-2 sm:grid-cols-3"
                  : "sm:grid-cols-2"
              )}
            >
              {options.map((option) => {
                const Icon = option.icon
                const isSelected = selected === option.value
                const isSubject = current.key === "subject"

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => select(option.value)}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      isSelected
                        ? "border-brand bg-brand/10"
                        : "border-border/70 bg-card/40 hover:border-brand/40 hover:bg-card"
                    )}
                  >
                    {Icon ? (
                      <span
                        className={cn(
                          "flex shrink-0 items-center justify-center rounded-lg transition-colors",
                          isSubject ? "size-9" : "size-8",
                          isSelected
                            ? "bg-brand text-brand-foreground"
                            : "bg-brand/12 text-brand group-hover:bg-brand/20"
                        )}
                      >
                        <Icon className={isSubject ? "size-4" : "size-4"} aria-hidden="true" />
                      </span>
                    ) : null}

                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-sm leading-tight font-medium",
                          !isSubject && "truncate"
                        )}
                      >
                        {option.label}
                      </span>
                      {option.description ? (
                        <span
                          className={cn(
                            "mt-0.5 block truncate text-xs text-muted-foreground",
                            isSubject && "hidden sm:block"
                          )}
                        >
                          {option.description}
                        </span>
                      ) : null}
                    </span>

                    {isSelected ? (
                      <CheckIcon className="ml-auto size-4 shrink-0 text-brand" aria-hidden="true" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border/50 pt-5">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeftIcon className="size-4" aria-hidden="true" />
              Back
            </button>

            <p className="hidden text-xs text-muted-foreground sm:block">
              Tip: use <kbd className="rounded border border-border/70 bg-card px-1.5 py-0.5 font-mono text-[0.65rem]">←</kbd> to go back
            </p>
          </div>
        </div>
      </div>

      <aside className="rounded-[2rem] border border-border/70 bg-card/40 p-5 lg:sticky lg:top-28">
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-brand" aria-hidden="true" />
          <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Your fit profile
          </p>
        </div>

        <ul className="mt-5 space-y-4">
          {steps.map((item, index) => {
            const value = describe(item.key, answers[item.key])
            const isDone = index < step || (index === step && value !== undefined)

            return (
              <li key={item.key} className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border text-[0.6rem] transition-colors",
                    isDone
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border/80 text-muted-foreground"
                  )}
                  aria-hidden="true"
                >
                  {isDone ? <CheckIcon className="size-3" /> : index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {item.eyebrow}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 truncate text-sm",
                      value ? "font-medium" : "text-muted-foreground"
                    )}
                  >
                    {value ?? "Not answered yet"}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-6 rounded-xl border border-border/60 bg-background/50 p-3.5 text-xs leading-relaxed text-muted-foreground">
          Subject fit counts most, then level, schedule and teaching style. We
          show the reasoning — no black box.
        </div>
      </aside>
    </div>
  )
}

function Results({
  answers,
  matches,
  onEdit,
  onRestart,
}: {
  answers: FitAnswers
  matches: ReturnType<typeof scoreTutors>
  onEdit: () => void
  onRestart: () => void
}) {
  const [best, ...rest] = matches
  if (!best) return null

  const alternatives = rest
    .filter((match) => match.tutor.subjects.includes(answers.subject))
    .slice(0, 2)

  const summary = [
    describe("subject", answers.subject),
    describe("level", answers.level),
    describe("slot", answers.slot),
    describe("style", answers.style),
  ].filter(Boolean)

  return (
    <div className="animate-rise mt-10 rounded-[2rem] border border-border/70 bg-card/60 p-2 shadow-2xl shadow-black/10">
      <div className="rounded-[1.6rem] border border-border/40 bg-background/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              <SparklesIcon className="size-3.5 text-brand" aria-hidden="true" />
              Your fit report
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              You and{" "}
              <span className="text-brand italic">{best.tutor.name}</span> are a{" "}
              {best.score}% fit.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="rounded-full border border-border/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Edit answers
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcwIcon className="size-3.5" aria-hidden="true" />
              Start over
            </button>
          </div>
        </div>

        <ul className="mt-5 flex list-none flex-wrap gap-2">
          {summary.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid min-w-0 gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <BestMatch match={best} />

          <div className="min-w-0 space-y-3">
            <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Also worth a look
            </p>

            {alternatives.length > 0 ? (
              alternatives.map((match) => (
                <RunnerUp
                  key={match.tutor.slug}
                  match={match}
                  exclude={best.reasons}
                />
              ))
            ) : (
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4 text-xs leading-relaxed text-muted-foreground">
                {best.tutor.name.split(" ")[0]} is our only current match in{" "}
                {describe("subject", answers.subject)} — but new tutors join
                every week, and the free intro call is a no-risk way to check
                the chemistry.
              </div>
            )}

            <div className="rounded-2xl border border-dashed border-border/70 p-4 text-xs leading-relaxed text-muted-foreground">
              A fit score is a starting point, not a verdict. The free intro
              call is where you find out if it actually clicks.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/find-a-tutor?subject=${answers.subject}`}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Browse every {describe("subject", answers.subject)} tutor
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={`mailto:hello@tutorpoint.com?subject=${encodeURIComponent(
              `Intro lesson with ${best.tutor.name}`
            )}`}
            className={cn(
              buttonVariants(),
              "h-11 gap-1.5 rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/85"
            )}
          >
            Book a free intro with {best.tutor.name.split(" ")[0]}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}

function BestMatch({ match }: { match: { tutor: Tutor; score: number; reasons: string[] } }) {
  const { tutor, score, reasons } = match

  return (
    <div className="min-w-0 rounded-3xl border border-brand/30 bg-brand/5 p-5">
      <div className="flex items-start gap-4">
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-2xl bg-brand/15 ring-1 ring-brand/30">
          <TutorPhoto tutor={tutor} sizes="56px" decorative />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[0.62rem] tracking-[0.16em] text-brand uppercase">
            Strongest match
          </p>
          <h3 className="mt-1 flex items-center gap-1.5 font-display text-2xl leading-tight tracking-tight">
            <span className="truncate">{tutor.name}</span>
            {tutor.verified ? (
              <BadgeCheckIcon
                className="size-4 shrink-0 text-brand"
                aria-label="Verified tutor"
              />
            ) : null}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {tutor.headline}
          </p>
        </div>

        <div
          className="relative hidden size-20 shrink-0 place-items-center rounded-full sm:grid"
          style={{
            background: `conic-gradient(var(--brand) ${score * 3.6}deg, color-mix(in oklab, var(--foreground) 12%, transparent) 0deg)`,
          }}
          role="img"
          aria-label={`${getFitVerdict(score)} — ${score} percent`}
        >
          <div className="grid size-[4.1rem] place-items-center rounded-full bg-card">
            <span className="font-display text-xl leading-none">{score}%</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground sm:hidden">
          {score}% fit
        </span>
        <span className="inline-flex items-center gap-1">
          <StarIcon className="size-3.5 fill-current text-brand" aria-hidden="true" />
          <span className="font-medium text-foreground">{tutor.rating.toFixed(1)}</span>
          ({tutor.reviewCount})
        </span>
        <span>{tutor.lessons.toLocaleString("en-US")} lessons</span>
        <span>
          <span className="font-medium text-foreground">${tutor.price}</span>/hr
        </span>
        <span>{getFitVerdict(score)}</span>
      </div>

      <ul className="mt-5 space-y-2">
        {reasons.map((reason) => (
          <li key={reason} className="flex items-start gap-2 text-sm">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            <span>{reason}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RunnerUp({
  match,
  exclude = [],
}: {
  match: { tutor: Tutor; score: number; reasons: string[] }
  exclude?: string[]
}) {
  const { tutor, score, reasons } = match
  const secondary =
    reasons.find((reason) => !exclude.includes(reason)) ?? tutor.headline

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/50 p-3.5">
      <span className="relative block size-10 shrink-0 overflow-hidden rounded-xl bg-brand/12 ring-1 ring-border/70">
        <TutorPhoto tutor={tutor} sizes="40px" decorative />
      </span>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 truncate text-sm font-medium">
          {tutor.name}
          {tutor.verified ? (
            <BadgeCheckIcon className="size-3.5 shrink-0 text-brand" aria-label="Verified tutor" />
          ) : null}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {secondary}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="font-display text-lg leading-none">{score}%</p>
        <p className="mt-0.5 text-[0.6rem] text-muted-foreground uppercase">fit</p>
      </div>
    </div>
  )
}

export { FitTest }
