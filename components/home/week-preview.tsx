import {
  BellRingIcon,
  CalendarCheckIcon,
  CheckIcon,
  ClockIcon,
  VideoIcon,
} from "lucide-react"

const sessions = [
  {
    day: "Mon",
    date: "12",
    time: "6:00 PM",
    subject: "Mathematics",
    tutor: "Ayesha R.",
    status: "Confirmed",
  },
  {
    day: "Wed",
    date: "14",
    time: "7:30 PM",
    subject: "IELTS writing",
    tutor: "Daniel W.",
    status: "Confirmed",
  },
  {
    day: "Fri",
    date: "16",
    time: "4:00 PM",
    subject: "Programming",
    tutor: "Marcus L.",
    status: "Pending",
  },
]

function WeekPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute inset-x-10 top-10 bottom-10 -z-10 rounded-[2.5rem] bg-brand/15 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-2xl shadow-black/30">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
          <div>
            <p className="text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
              Your week
            </p>
            <p className="mt-0.5 font-display text-xl leading-tight">
              Three sessions
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/12 px-2.5 py-1 text-[0.65rem] font-medium text-brand">
            <CalendarCheckIcon className="size-3" aria-hidden="true" />
            This week
          </span>
        </div>

        <ul className="divide-y divide-border/50">
          {sessions.map((session) => (
            <li
              key={`${session.day}-${session.subject}`}
              className="flex items-center gap-3 px-5 py-3.5"
            >
              <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl border border-border/70 bg-background/60">
                <span className="text-[0.6rem] tracking-wide text-muted-foreground uppercase">
                  {session.day}
                </span>
                <span className="font-display text-base leading-none">
                  {session.date}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{session.subject}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <VideoIcon className="size-3" aria-hidden="true" />
                  {session.tutor} · {session.time}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/70 px-2 py-0.5 text-[0.6rem] font-medium text-muted-foreground">
                {session.status === "Confirmed" && (
                  <CheckIcon className="size-2.5 text-brand" aria-hidden="true" />
                )}
                {session.status}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-t border-border/60 px-5 py-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Calculus goal</span>
            <span className="font-medium">2 of 5 sessions</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={2}
            aria-label="Calculus goal progress"
          >
            <div className="h-full w-2/5 rounded-full bg-brand" />
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border/60 bg-background/50 px-3 py-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-brand/15 text-brand">
              <ClockIcon className="size-3.5" aria-hidden="true" />
            </span>
            <p className="text-xs text-muted-foreground">
              Next session in <span className="font-medium text-foreground">2 days</span>
            </p>
            <span className="ml-auto text-xs font-medium text-brand">Join ↗</span>
          </div>
        </div>
      </div>

      <div className="animate-float-slow absolute -top-4 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-[0.65rem] font-medium shadow-lg shadow-black/20">
        <BellRingIcon className="size-3 text-brand" aria-hidden="true" />
        Auto-reminders on
      </div>
    </div>
  )
}

export { WeekPreview }
