export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-busy="true">
      <span className="sr-only">Loading page…</span>
      <div className="h-4 w-28 animate-pulse rounded-full bg-muted" />
      <div className="mt-5 h-11 w-2/3 max-w-xl animate-pulse rounded-xl bg-muted" />
      <div className="mt-3 h-4 w-1/2 max-w-md animate-pulse rounded-full bg-muted" />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-border/60">
            <div className="aspect-[16/9] w-full animate-pulse bg-muted" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-4/5 animate-pulse rounded-full bg-muted" />
              <div className="h-3 w-1/3 animate-pulse rounded-full bg-muted" />
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-muted" />
              <div className="h-9 w-full animate-pulse rounded-xl bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
