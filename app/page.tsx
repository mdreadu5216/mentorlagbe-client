import Link from "next/link"
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BookOpenCheckIcon,
  CalendarCheckIcon,
  CreditCardIcon,
  FileSearchIcon,
  GraduationCapIcon,
  MessageSquareQuoteIcon,
  SparklesIcon,
  StarIcon,
  UserRoundCheckIcon,
} from "lucide-react"

import { Hero } from "@/components/home/hero"
import { SectionHeading } from "@/components/section-heading"
import { Stars } from "@/components/stars"
import { TuitionCard } from "@/components/tuition/tuition-card"
import { buttonVariants } from "@/components/ui/button"
import { buildQuery, serverRequest } from "@/lib/api"
import type { Tuition } from "@/lib/types"
import { cn } from "@/lib/utils"

const stats = [
  { value: "12+", label: "Approved batches" },
  { value: "6", label: "Verified tutors" },
  { value: "4.9/5", label: "Average rating" },
  { value: "10", label: "Live applications" },
]

const steps = [
  {
    icon: UserRoundCheckIcon,
    title: "Create a free account",
    body: "Sign up as a student or a tutor. BetterAuth keeps your session secure, and a free plan is ready from day one.",
  },
  {
    icon: FileSearchIcon,
    title: "Find or post a batch",
    body: "Students search approved batches by subject, class level and mode. Tutors post a batch with a banner in minutes.",
  },
  {
    icon: MessageSquareQuoteIcon,
    title: "Apply and get accepted",
    body: "Send a short application with your schedule and phone. Tutors accept or decline, and you track the status live.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Learn with confidence",
    body: "Every listing is approved by an admin before it goes public, so families only see real, verified batches.",
  },
]

const subjectTones = [
  "from-emerald-500/15 to-emerald-500/0 text-emerald-700 dark:text-emerald-300",
  "from-sky-500/15 to-sky-500/0 text-sky-700 dark:text-sky-300",
  "from-amber-500/15 to-amber-500/0 text-amber-700 dark:text-amber-300",
  "from-violet-500/15 to-violet-500/0 text-violet-700 dark:text-violet-300",
  "from-rose-500/15 to-rose-500/0 text-rose-700 dark:text-rose-300",
  "from-teal-500/15 to-teal-500/0 text-teal-700 dark:text-teal-300",
]

const testimonials = [
  {
    name: "Tanvir Ahmed",
    role: "HSC 2027 · BUET aspirant",
    photo: "/tutors/marcus-lee.jpg",
    rating: 5,
    quote:
      "I applied to three batches on a Friday and got accepted the same evening. My maths score went from 62 to 88 in a month.",
  },
  {
    name: "Nusrat Jahan",
    role: "IELTS 7.5 · UK applicant",
    photo: "/tutors/leila-haddad.jpg",
    rating: 5,
    quote:
      "The writing feedback was returned within 24 hours, every single time. That is the reason my band jumped from 6.0.",
  },
  {
    name: "Maliha Chowdhury",
    role: "Medical admission candidate",
    photo: "/tutors/amara-diallo.jpg",
    rating: 4,
    quote:
      "Biology MCQs finally make sense. The dashboard keeps every application and review in one place, which saved me during admission season.",
  },
]

const freeFeatures = [
  "Post up to 2 tuitions (tutor)",
  "Save up to 5 tuitions (student)",
  "Apply to unlimited batches",
  "Standard listing placement",
]

const proFeatures = [
  "Unlimited tuition posts",
  "Unlimited saved tuitions",
  "Verified Pro badge",
  "Priority in search results",
]

export default async function HomePage() {
  const [featured, facets] = await Promise.all([
    serverRequest<{ items: Tuition[] }>("/tuitions/featured"),
    serverRequest<{ subjects: string[] }>("/tuitions/facets"),
  ])

  const tuitions = featured?.items ?? []
  const subjects = facets?.subjects ?? []

  return (
    <>
      <Hero subjects={subjects.slice(0, 8)} />

      <section aria-label="Platform statistics" className="border-y border-border/60 bg-card/40">
        <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="order-2 mt-1 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Fresh batches"
          title={
            <>
              Newly approved tuitions,{" "}
              <span className="italic text-brand">ready to join</span>
            </>
          }
          description="The six latest tuition batches approved by our moderators. Every card shows the monthly fee, mode and tutor up front — no hidden steps."
          action={{ label: "Browse all tuitions", href: "/tuitions" }}
        />

        {tuitions.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tuitions.map((tuition) => (
              <TuitionCard key={tuition.id} tuition={tuition} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-heading text-xl">Batches are being reviewed right now.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Check back soon, or run the seed script to load the demo catalogue.
            </p>
          </div>
        )}
      </section>

      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="How MentorLagbe works"
            title="Four calm steps from search to first class"
            description="No back-and-forth phone calls, no unverified listings. Just a clear flow for students and tutors."
            align="center"
          />

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex h-full flex-col rounded-2xl border border-border/70 bg-background p-5"
              >
                <span className="absolute top-5 right-5 font-display text-4xl text-muted-foreground/80" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-11 place-items-center rounded-xl bg-brand/12 text-brand">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Popular subjects"
              title="Find your subject, then your mentor"
              description="Filter by subject, class level or Online/Offline mode. Search runs on the server, so results stay fast as the catalogue grows."
            />

            <div className="mt-8 flex flex-wrap gap-2">
              {(subjects.length > 0
                ? subjects
                : ["Mathematics", "Physics", "IELTS", "Programming"]
              ).map((subject, index) => (
                <Link
                  key={subject}
                  href={`/tuitions${buildQuery({ subject })}`}
                  className={cn(
                    "rounded-full border border-border/70 bg-gradient-to-br px-4 py-2 text-sm font-medium transition-colors hover:border-brand/50",
                    subjectTones[index % subjectTones.length]
                  )}
                >
                  {subject}
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/tuitions"
                className={cn(buttonVariants({ variant: "default" }), "h-10 rounded-full px-5")}
              >
                Browse tuitions
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/how-it-works"
                className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-full px-5")}
              >
                See the full flow
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
              >
                <div>
                  <Stars rating={item.rating} />
                  <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border/60 pt-4">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local avatar asset */}
                  <img
                    src={item.photo}
                    alt=""
                    className="size-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}

            <div className="flex flex-col justify-between rounded-2xl border border-brand/30 bg-brand/8 p-5">
              <div>
                <SparklesIcon className="size-5 text-brand" aria-hidden="true" />
                <p className="mt-3 font-heading text-xl">Ready to teach?</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Post your batch, set your monthly fee and start receiving student applications
                  this week.
                </p>
              </div>
              <Link
                href="/sign-up"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-foreground"
              >
                Become a tutor
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Free vs Pro"
            title="Start free. Upgrade when your batch fills up."
            description="Tutors get unlimited posts on Pro. Students get unlimited saves and priority review. Both plans run through Stripe Checkout."
            action={{ label: "Compare plans", href: "/pricing" }}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-background p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-2xl">Free</h3>
                <p className="font-display text-3xl">$0</p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Everything you need to test the waters.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {freeFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <BadgeCheckIcon className="mt-0.5 size-4 text-muted-foreground" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-brand/40 bg-brand/8 p-6">
              <span className="absolute top-5 right-5 rounded-full bg-foreground px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-background uppercase">
                Most popular
              </span>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-2xl">Pro</h3>
                <p className="font-display text-3xl">
                  $10<span className="text-base text-muted-foreground">–15/mo</span>
                </p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                For tutors filling batches and students applying seriously.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {proFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <BadgeCheckIcon className="mt-0.5 size-4 text-brand" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-foreground px-6 py-14 text-background sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-brand/25 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
              <GraduationCapIcon className="size-3.5" aria-hidden="true" />
              Join 12,000+ learners
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl">
              Your next mentor is one application away.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-background/70 sm:text-base">
              Create a free account, browse admin-approved batches and apply with your schedule.
              It takes less than two minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/sign-up"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-background/90"
              >
                Create free account
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/tuitions"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-6 text-sm font-medium text-background transition-colors hover:bg-white/10"
              >
                <CreditCardIcon className="size-4" aria-hidden="true" />
                Browse before joining
              </Link>
            </div>
          </div>
          <div className="relative mt-10 flex flex-wrap gap-6 text-sm text-background/70 sm:absolute sm:right-12 sm:bottom-12 sm:mt-0">
            <span className="flex items-center gap-2">
              <CalendarCheckIcon className="size-4" aria-hidden="true" />
              Apply any day
            </span>
            <span className="flex items-center gap-2">
              <BookOpenCheckIcon className="size-4" aria-hidden="true" />
              Admin-approved posts
            </span>
            <span className="flex items-center gap-2">
              <StarIcon className="size-4" aria-hidden="true" />
              4.9 average rating
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
