import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata = {
  title: "Sign in",
  description: "Sign in to your MentorLagbe account to manage applications and tuition posts.",
}

export default function SignInPage() {
  return (
    <AuthShell mode="sign-in">
      <SignInForm />
    </AuthShell>
  )
}
