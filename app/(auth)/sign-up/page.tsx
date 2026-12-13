import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata: Metadata = {
  title: "Create your account",
  description:
    "Create a free Tutor Point account to save tutors, book free intro calls and keep every lesson note in one place.",
  robots: { index: false, follow: true },
}

export default function SignUpPage() {
  return (
    <AuthShell mode="sign-up">
      <SignUpForm />
    </AuthShell>
  )
}
