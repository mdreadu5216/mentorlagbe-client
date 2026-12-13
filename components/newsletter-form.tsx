"use client"

import * as React from "react"
import { MailIcon, CheckIcon } from "lucide-react"

function NewsletterForm() {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim() === "") return
    setSubscribed(true)
  }

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>

      <div className="flex items-center gap-2 rounded-full border border-border/70 bg-card/70 p-1.5 pl-4 transition-colors focus-within:border-brand/50">
        <MailIcon
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
        />
        <button
          type="submit"
          disabled={subscribed}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-brand px-3.5 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand/85 disabled:opacity-70"
        >
          {subscribed ? (
            <>
              <CheckIcon className="size-3.5" aria-hidden="true" />
              Joined
            </>
          ) : (
            "Join"
          )}
        </button>
      </div>

      <p aria-live="polite" className="mt-2 text-xs text-muted-foreground">
        {subscribed
          ? "You're on the list — see you in your inbox."
          : "One short note a month. No noise, ever."}
      </p>
    </form>
  )
}

export { NewsletterForm }
