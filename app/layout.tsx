import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import { Toaster } from "sonner"

import "./globals.css"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/lib/auth-provider"
import { cn } from "@/lib/utils"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MentorLagbe — Find your ideal tutor or mentorship batch",
    template: "%s · MentorLagbe",
  },
  description:
    "MentorLagbe connects students with verified tutors for subject-wise batches and one-to-one mentorship. Browse approved tuitions, apply in minutes and manage everything from one dashboard.",
  keywords: [
    "tuition",
    "tutor",
    "mentorship",
    "Bangladesh",
    "HSC",
    "IELTS",
    "online tuition",
  ],
  openGraph: {
    title: "MentorLagbe — Smart tuition and mentorship platform",
    description:
      "Verified tutors, approved tuition batches and a simple application flow for students across Bangladesh.",
    type: "website",
    siteName: "MentorLagbe",
  },
  twitter: {
    card: "summary_large_image",
    title: "MentorLagbe",
    description: "Find the right tutor or mentorship batch, faster.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable,
        instrumentSerif.variable
      )}
    >
      <body>
        <ThemeProvider>
          <AuthProvider>
            <div className="flex min-h-svh flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <Toaster position="top-center" richColors closeButton />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
