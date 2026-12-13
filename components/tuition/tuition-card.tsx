import Link from "next/link"
import {
  ArrowUpRightIcon,
  CalendarDaysIcon,
  MapPinIcon,
  UsersIcon,
} from "lucide-react"

import { StatusBadge } from "@/components/status-badge"
import { UserAvatar } from "@/components/user-avatar"
import { formatTaka } from "@/lib/format"
import type { Tuition } from "@/lib/types"
import { cn } from "@/lib/utils"

export function TuitionCard({
  tuition,
  className,
}: {
  tuition: Tuition
  className?: string
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-foreground/5",
        className
      )}
    >
      <Link
        href={`/tuitions/${tuition.id}`}
        className="relative block aspect-[16/9] overflow-hidden bg-muted"
      >
        <span className="sr-only">View {tuition.title} details</span>
        {/* eslint-disable-next-line @next/next/no-img-element -- banners may be SVG assets or ImgBB URLs */}
        <img
          src={tuition.bannerImage}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-[0.68rem] font-semibold text-foreground backdrop-blur">
            {tuition.subject}
          </span>
          <StatusBadge value={tuition.mode} className="backdrop-blur" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg leading-snug">
            <Link href={`/tuitions/${tuition.id}`} className="hover:text-brand">
              {tuition.title}
            </Link>
          </h3>
        </div>

        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {tuition.classLevel}
        </p>

        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <MapPinIcon className="size-3.5" aria-hidden="true" />
            <span className="line-clamp-1">{tuition.location}</span>
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDaysIcon className="size-3.5" aria-hidden="true" />
            {tuition.daysPerWeek} day{tuition.daysPerWeek > 1 ? "s" : ""}/week
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/60 pt-3">
          <div className="min-w-0">
            <p className="text-[0.68rem] tracking-wide text-muted-foreground uppercase">
              Monthly
            </p>
            <p className="font-heading text-lg text-foreground">
              {formatTaka(tuition.monthlyFee)}
            </p>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <UserAvatar name={tuition.tutorName} className="size-7" />
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{tuition.tutorName}</p>
              <p className="flex items-center gap-1 text-[0.68rem] text-muted-foreground">
                <UsersIcon className="size-3" aria-hidden="true" />
                Verified tutor
              </p>
            </div>
          </div>
        </div>

        <Link
          href={`/tuitions/${tuition.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-foreground"
        >
          View details
          <ArrowUpRightIcon className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
