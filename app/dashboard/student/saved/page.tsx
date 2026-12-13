import { PageHeader } from "@/components/dashboard/ui"
import { SavedList } from "@/components/student/saved-list"

export const metadata = { title: "Saved tuitions" }

export default function StudentSavedPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Student"
        title="Saved tuitions"
        description="Your shortlist. Saved batches stay here until you remove them, even after a tutor closes a post."
      />
      <div className="mt-6">
        <SavedList />
      </div>
    </div>
  )
}
