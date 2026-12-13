import Link from "next/link"
import { notFound } from "next/navigation"
import {
  BadgeCheckIcon,
  CalendarDaysIcon,
  ChevronRightIcon,
  ClockIcon,
  GraduationCapIcon,
  MapPinIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { StatusBadge } from "@/components/status-badge"
import { Stars } from "@/components/stars"
import { TuitionActions } from "@/components/tuition/tuition-actions"
import { UserAvatar } from "@/components/user-avatar"
import { serverRequest } from "@/lib/api"
import { formatDate, formatTaka } from "@/lib/format"
import type { TuitionDetail } from "@/lib/types"

export const dynamic = "force-dynamic"

type Params = Promise<{ id: string }>

async function getTuition(id: string) {
  const data = await serverRequest<{ tuition: TuitionDetail }>(`/tuitions/${id}`)
  return data?.tuition ?? null
}

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params
  const tuition = await getTuition(id)

  if (!tuition) return { title: "Tuition not found" }

  return {
    title: tuition.title,
    description: `${tuition.subject} · ${tuition.classLevel} · ${tuition.mode} — ${formatTaka(
      tuition.monthlyFee
    )}/month with ${tuition.tutorName} on MentorLagbe.`,
  }
}

export default async function TuitionDetailsPage({ params }: { params: Params }) {
  const { id } = await params
  const tuition = await getTuition(id)

  if (!tuition) notFound()

  const facts = [
    { icon: GraduationCapIcon, label: "Subject", value: tuition.subject },
    { icon: UsersIcon, label: "Class level", value: tuition.classLevel },
    { icon: CalendarDaysIcon, label: "Days per week", value: `${tuition.daysPerWeek} day${tuition.daysPerWeek > 1 ? "s" : ""}` },
    { icon: MapPinIcon, label: "Location", value: tuition.location },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRightIcon className="size-3.5" aria-hidden="true" />
        <Link href="/tuitions" className="hover:text-foreground">
          Browse tuitions
        </Link>
        <ChevronRightIcon className="size-3.5" aria-hidden="true" />
        <span className="truncate text-foreground">{tuition.title}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element -- banner may be an SVG asset or ImgBB URL */}
            <img
              src={tuition.bannerImage}
              alt={`${tuition.title} banner`}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <StatusBadge value={tuition.mode} />
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-muted-foreground uppercase">
              {tuition.subject}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-muted-foreground uppercase">
              {tuition.classLevel}
            </span>
            {tuition.tutor.isPro ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-background uppercase">
                <BadgeCheckIcon className="size-3" aria-hidden="true" />
                Verified pro
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            {tuition.title}
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ClockIcon className="size-4" aria-hidden="true" />
              Posted {formatDate(tuition.createdAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheckIcon className="size-4" aria-hidden="true" />
              Admin approved
            </span>
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 p-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/12 text-brand">
                  <fact.icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-[0.68rem] font-semibold tracking-wide text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <section className="mt-10">
            <h2 className="font-heading text-2xl">About this batch</h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line text-muted-foreground">
              {tuition.description}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-heading text-2xl">Meet your tutor</h2>
            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-start">
              <UserAvatar name={tuition.tutor.name} image={tuition.tutor.image} className="size-12" />
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-medium">
                  {tuition.tutor.name}
                  {tuition.tutor.isPro ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand/15 px-2 py-0.5 text-[0.65rem] font-semibold text-emerald-900 uppercase dark:text-emerald-200">
                      <BadgeCheckIcon className="size-3" aria-hidden="true" />
                      Pro
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {tuition.tutor.bio || "This tutor has not added a bio yet."}
                </p>
                <a
                  href={`mailto:${tuition.tutorEmail}`}
                  className="mt-2 inline-flex text-xs font-medium text-brand hover:text-foreground"
                >
                  {tuition.tutorEmail}
                </a>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-2xl">Student feedback</h2>
              {tuition.rating.count > 0 ? (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Stars rating={tuition.rating.average} />
                  {tuition.rating.average.toFixed(1)} from {tuition.rating.count} review
                  {tuition.rating.count === 1 ? "" : "s"}
                </p>
              ) : null}
            </div>

            {tuition.reviews.length > 0 ? (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {tuition.reviews.map((review) => (
                  <li
                    key={review.id}
                    className="rounded-2xl border border-border/70 bg-card/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{review.studentName}</p>
                      <Stars rating={review.rating} starClassName="size-3.5" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {review.feedback}
                    </p>
                    <p className="mt-2 text-[0.68rem] text-muted-foreground">
                      {formatDate(review.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-2xl border border-dashed border-border/70 bg-card/40 px-4 py-5 text-sm text-muted-foreground">
                Accepted students can leave a rating here after their first weeks.
              </p>
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-lg shadow-foreground/5">
            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Monthly fee
            </p>
            <p className="mt-1 font-display text-4xl">{formatTaka(tuition.monthlyFee)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {tuition.daysPerWeek} class{tuition.daysPerWeek > 1 ? "es" : ""} per week ·{" "}
              {tuition.mode.toLowerCase()}
            </p>

            <div className="mt-5 border-t border-border/60 pt-4">
              <TuitionActions
                tuitionId={tuition.id}
                alreadyApplied={tuition.alreadyApplied}
                isSaved={tuition.isSaved}
              />
            </div>

            <p className="mt-4 text-[0.7rem] leading-relaxed text-muted-foreground">
              MentorLagbe never asks for advance payment. Discuss fees and schedule directly with
              the tutor after your application is accepted.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
