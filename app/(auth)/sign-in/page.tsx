import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to your Tutor Point account to book lessons, message tutors and keep every lesson note in one place.",
  robots: { index: false, follow: true },
}

export default function SignInPage() {
  return (
    <AuthShell mode="sign-in">
      <SignInForm />
    </AuthShell>
  )
}
