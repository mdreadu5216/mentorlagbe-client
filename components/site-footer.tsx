import Link from "next/link"
import { GraduationCapIcon } from "lucide-react"

import { NewsletterForm } from "@/components/newsletter-form"

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Find a tutor", href: "/find-a-tutor" },
      { label: "Subjects", href: "/subjects" },
      { label: "Fit test", href: "/fit" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/how-it-works" },
      { label: "Become a tutor", href: "mailto:hello@tutorpoint.com?subject=Become%20a%20tutor" },
      { label: "Careers", href: "mailto:hello@tutorpoint.com?subject=Careers" },
      { label: "Blog", href: "/how-it-works" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "mailto:hello@tutorpoint.com?subject=Help" },
      { label: "Contact", href: "mailto:hello@tutorpoint.com" },
      { label: "Safety", href: "/how-it-works" },
      { label: "Privacy", href: "/how-it-works" },
      { label: "Terms", href: "/how-it-works" },
    ],
  },
]

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "YouTube", href: "https://youtube.com" },
]

function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-brand/6 blur-3xl"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.5fr] lg:gap-20">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Tutor Point — home"
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm shadow-brand/30">
                <GraduationCapIcon
                  className="size-5"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </span>
              <span className="font-heading text-xl tracking-tight">
                Tutor Point
              </span>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              One-on-one tutoring with people who notice the “oh — now I get it”
              moment as much as you do.
            </p>

            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © 2026 Tutor Point. Built for curious minds.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-4">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-brand"
                >
                  {social.label}
                </Link>
              ))}
            </div>
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
