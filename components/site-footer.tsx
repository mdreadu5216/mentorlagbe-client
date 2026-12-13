import Link from "next/link"
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { Logo } from "@/components/logo"
import { NewsletterForm } from "@/components/newsletter-form"

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Browse tuitions", href: "/tuitions" },
      { label: "Pro plans", href: "/pricing" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Create an account", href: "/sign-up" },
      { label: "Sign in", href: "/sign-in" },
    ],
  },
  {
    title: "For tutors",
    links: [
      { label: "Post a tuition", href: "/dashboard/tutor/post-tuition" },
      { label: "Manage applicants", href: "/dashboard/tutor/applicants" },
      { label: "Tutor dashboard", href: "/dashboard/tutor" },
      { label: "Pro tutor plan", href: "/pricing" },
    ],
  },
  {
    title: "For students",
    links: [
      { label: "Find a batch", href: "/tuitions" },
      { label: "My applications", href: "/dashboard/student/my-applications" },
      { label: "Saved tuitions", href: "/dashboard/student/saved" },
      { label: "Student dashboard", href: "/dashboard/student" },
    ],
  },
]

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  )
}

const socials = [
  { label: "MentorLagbe on X", href: "https://x.com", icon: XLogo },
  {
    label: "MentorLagbe on Facebook",
    href: "https://facebook.com",
    icon: (props: { className?: string }) => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={props.className} fill="currentColor">
        <path d="M13.5 21v-7.5h2.7l.4-3.1h-3.1V8.4c0-.9.3-1.5 1.6-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6v3.1h2.7V21h3.2Z" />
      </svg>
    ),
  },
  {
    label: "MentorLagbe on LinkedIn",
    href: "https://linkedin.com",
    icon: (props: { className?: string }) => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={props.className} fill="currentColor">
        <path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3A1.97 1.97 0 0 0 3.28 5a1.98 1.98 0 1 0 3.94 0A1.97 1.97 0 0 0 5.25 3ZM21 13.9c0-3.4-1.8-5-4.2-5a3.6 3.6 0 0 0-3.3 1.8V8.5H10.1V21h3.4v-6.6c0-1.6.8-2.6 2.1-2.6s2 .9 2 2.6V21H21v-7.1Z" />
      </svg>
    ),
  },
]

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              MentorLagbe connects students with verified tutors across Bangladesh and beyond —
              subject-wise batches, one-to-one mentorship and a calm, human booking experience.
            </p>

            <NewsletterForm />

            <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <MailIcon className="size-4 shrink-0 text-brand" aria-hidden="true" />
                <a className="hover:text-foreground" href="mailto:hello@mentorlagbe.com">
                  hello@mentorlagbe.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="size-4 shrink-0 text-brand" aria-hidden="true" />
                <a className="hover:text-foreground" href="tel:+8801700000000">
                  +880 1700-000000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPinIcon className="size-4 shrink-0 text-brand" aria-hidden="true" />
                Dhanmondi, Dhaka, Bangladesh
              </li>
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-heading text-base">{column.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MentorLagbe. Built for students who deserve the right
            mentor.
          </p>

          <ul className="flex items-center gap-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
