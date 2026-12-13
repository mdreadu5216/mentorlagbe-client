import { ProfileForm } from "@/components/dashboard/profile-form"
import { PageHeader } from "@/components/dashboard/ui"

export const metadata = { title: "Update profile" }

export default function ProfilePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title="Update your profile"
        description="Keep your name, phone number and bio current so students and tutors can reach you."
      />
      <div className="mt-6">
        <ProfileForm />
      </div>
    </div>
  )
}
