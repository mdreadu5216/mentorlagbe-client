import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata = {
  title: "Sign up",
  description:
    "Create a free MentorLagbe account as a student or tutor and start browsing approved tuition batches.",
}

export default function SignUpPage() {
  return (
    <AuthShell mode="sign-up">
      <SignUpForm />
    </AuthShell>
  )
}
