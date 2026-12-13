import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  ClockIcon,
  HeadphonesIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

import { Hero } from "@/components/home/hero"
import { WeekPreview } from "@/components/home/week-preview"
import { SectionHeading } from "@/components/section-heading"
import { SubjectCard } from "@/components/subject-card"
import { TutorCard } from "@/components/tutor-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { reviews } from "@/lib/reviews"
import { subjects } from "@/lib/subjects"
import { tutors } from "@/lib/tutors"
import { cn } from "@/lib/utils"

const stats = [
  { value: "12,000+", label: "Verified tutors" },
  { value: "40+", label: "Subjects covered" },
  { value: "190k", label: "Lessons booked" },
  { value: "96%", label: "Would recommend" },
]

const subjectSlugs = [
  "mathematics",
  "english",
  "programming",
  "ielts",
  "physics",
  "guitar",
  "spanish",
  "drawing",
]

const tutorSlugs = [
  "ayesha-rahman",
  "daniel-whitfield",
  "sofia-martinez",
  "marcus-lee",
]

const steps = [
  {
    icon: SearchIcon,
    title: "Tell us what you need",
    description:
      "Share the subject, level and schedule. It takes about a minute — no long forms, no placement tests.",
  },
  {
    icon: UsersIcon,
    title: "Meet your match",
    description:
      "We shortlist tutors who fit your goals, budget and free hours. Book a free intro call with any of them.",
  },
  {
    icon: TrendingUpIcon,
    title: "Learn and grow",
    description:
      "Meet online or in person, then track progress after every session. Switching tutors is always free.",
  },
]

const features = [
  {
    icon: ShieldCheckIcon,
    title: "Verified, background-checked tutors",
    description:
      "Every tutor passes an interview, a subject check and a trial lesson before you ever see their profile.",
  },
  {
    icon: ClockIcon,
    title: "Flexible scheduling, fair pricing",
    description:
      "Book around school or work at rates from $16/hr. No packages to buy and no hidden booking fees.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Real feedback, not just a grade",
    description:
      "After each session your tutor sends notes and one clear next step, so progress never stalls between lessons.",
  },
]

const testimonials = ["r1", "r4", "r7"].flatMap((id) => {
  const review = reviews.find((item) => item.id === id)
  return review ? [review] : []
})

const faqs = [
  {
    question: "How do I choose the right tutor?",
    answer:
      "Read their profile, compare ratings and lesson counts, then book a free intro call. If the chemistry is not there, switch to another tutor at no cost.",
  },
  {
    question: "How much do lessons cost?",
    answer:
      "Tutors set their own rates, usually between $16 and $35 per hour. The hourly price is shown on every profile and there are no booking fees.",
  },
  {
    question: "Can I try a lesson before committing?",
    answer:
      "Yes. Every tutor offers a free 20-minute intro call so you can talk through goals and level before paying for anything. No card required.",
  },
  {
    question: "Are lessons online or in person?",
    answer:
      "Both. Most lessons happen online with an interactive whiteboard, and you can filter for in-person tutors in your city where available.",
  },
  {
    question: "What if I'm not happy with a tutor?",
    answer:
      "Tell us within your first two paid lessons and we will either match you with someone new or refund those lessons — whichever you prefer.",
  },
]

export default function Page() {
  return (
    <main>
      <Hero />

      <section aria-label="Tutor Point at a glance" className="border-y border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-px bg-border/50 lg:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="bg-background px-5 py-8 sm:px-8 sm:py-10"
              >
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <p className="font-display text-4xl leading-none tracking-tight sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {item.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Browse by subject"
          title={
            <>
              Whatever you&apos;re{" "}
              <span className="text-brand italic">curious</span> about, there&apos;s
              a tutor for it.
            </>
          }
          description="From calculus to conversation practice — start with a subject, then narrow it down from there."
          action={{ label: "Browse all 40+ subjects", href: "/subjects" }}
        />

        <ul className="mt-10 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {subjectSlugs.map((slug) => {
            const subject = subjects.find((item) => item.slug === slug)
            if (!subject) return null

            return (
              <li key={slug}>
                <SubjectCard subject={subject} />
              </li>
            )
          })}
        </ul>
      </section>

      <section className="border-y border-border/60 bg-card/20">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Featured tutors"
            title={
              <>
                Meet a few of our{" "}
                <span className="text-brand italic">favourites</span>.
              </>
            }
            description="Real people with a real teaching style — every profile is reviewed before it goes live."
            action={{ label: "See all tutors", href: "/find-a-tutor" }}
          />

          <ul className="mt-10 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tutorSlugs.map((slug) => {
              const tutor = tutors.find((item) => item.slug === slug)
              if (!tutor) return null

              return (
                <li key={slug}>
                  <TutorCard tutor={tutor} />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From <span className="text-brand italic">“I’m stuck”</span> to{" "}
              <span className="text-brand italic">“I’ve got this”</span> in three
              steps.
            </>
          }
          description="No endless search, no package to decode. We do the shortlisting so you can get to the part that matters."
          align="center"
        />

        <ol className="mt-12 grid list-none gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand/12 text-brand">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span
                  className="font-mono text-xs text-muted-foreground"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-8 font-sans text-base font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ClockIcon className="size-3.5 text-brand" aria-hidden="true" />
          Average time from first search to booked session:{" "}
          <span className="font-medium text-foreground">2 days</span>
        </p>
      </section>

      <section className="border-y border-border/60 bg-card/20">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <div>
            <SectionHeading
              eyebrow="Why Tutor Point"
              title={
                <>
                  Tutoring that fits your life, not the{" "}
                  <span className="text-brand italic">other way around</span>.
                </>
              }
              description="The right person, at the right time, with a plan that actually makes sense for you."
            />

            <ul className="mt-9 space-y-6">
              {features.map((feature) => (
                <li key={feature.title} className="flex gap-4">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
                    <feature.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/how-it-works"
              className="group mt-9 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
            >
              See how matching works
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <WeekPreview />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Loved by learners"
          title={
            <>
              The kind of progress that shows up on{" "}
              <span className="text-brand italic">report cards</span>.
            </>
          }
          description="4.9 average from 12,000+ verified lessons — every review comes from a learner who booked and attended."
          align="center"
        />

        <ul className="mt-12 grid list-none gap-4 lg:grid-cols-3">
          {testimonials.map((review, index) => {
            const isFeatured = index === 1

            return (
              <li key={review.id} className={cn(isFeatured && "lg:-mt-4 lg:mb-[-1rem]")}>
                <figure
                  className={cn(
                    "flex h-full flex-col rounded-3xl border p-6",
                    isFeatured
                      ? "border-brand bg-brand text-brand-foreground shadow-2xl shadow-brand/15"
                      : "border-border/70 bg-card"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-0.5",
                      isFeatured ? "text-brand-foreground" : "text-brand"
                    )}
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <StarIcon
                        key={starIndex}
                        className="size-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed">
                    “{review.quote}”
                  </blockquote>

                  <figcaption
                    className={cn(
                      "mt-auto flex items-center gap-3 border-t pt-4",
                      isFeatured ? "border-brand-foreground/15" : "border-border/60"
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-9 place-items-center rounded-full text-xs font-semibold",
                        isFeatured
                          ? "bg-brand-foreground/12 text-brand-foreground"
                          : "bg-brand/15 text-brand"
                      )}
                      aria-hidden="true"
                    >
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{review.name}</p>
                      <p
                        className={cn(
                          "truncate text-xs",
                          isFeatured
                            ? "text-brand-foreground/70"
                            : "text-muted-foreground"
                        )}
                      >
                        {review.subject} · {review.date}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Good to know{" "}
                  <span className="text-brand italic">before you book</span>.
                </>
              }
              description="Can't find what you need? Our team usually replies within an hour."
            />

            <a
              href="mailto:hello@tutorpoint.com"
              className="group mt-8 flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 transition-colors hover:border-brand/40"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
                <HeadphonesIcon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">Still deciding?</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Talk to a real human at hello@tutorpoint.com
                </p>
              </div>
              <ArrowRightIcon
                className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </a>
          </div>

          <Accordion className="rounded-3xl border border-border/70 bg-card px-5 sm:px-6">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="py-4 text-sm font-medium hover:no-underline sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand px-6 py-14 text-brand-foreground sm:px-10 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full border border-brand-foreground/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full border border-brand-foreground/10"
          />

          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.18em] text-brand-foreground/70 uppercase">
                <SparklesIcon className="size-3.5" aria-hidden="true" />
                Start free · no card needed
              </p>

              <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Your next breakthrough starts with the right tutor.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-foreground/75 sm:text-base">
                Tell us what you&apos;re working on. We&apos;ll match you with a
                tutor who gets it — and you can start this week.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <Link
                href="/find-a-tutor"
                className={cn(
                  buttonVariants(),
                  "group h-12 gap-2 rounded-full bg-brand-foreground px-6 text-sm font-semibold text-brand hover:bg-brand-foreground/90"
                )}
              >
                Find my tutor
                <ArrowRightIcon
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/fit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-foreground/25 px-6 text-sm font-medium transition-colors hover:bg-brand-foreground/10"
              >
                Take the fit test
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
