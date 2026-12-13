
import type { Metadata } from "next"
import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google"

import "./globals.css"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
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

export const metadata: Metadata = {
  title: {
    default: "Tutor Point — Find the right tutor",
    template: "%s · Tutor Point",
  },
  description:
    "1:1 tutoring for every subject and level. Browse 40+ subjects, compare verified tutors and book a session that fits your schedule.",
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
          <div className="flex min-h-svh flex-col">
            <SiteHeader />

            <div className="flex-1">
              {children}
            </div>

            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
