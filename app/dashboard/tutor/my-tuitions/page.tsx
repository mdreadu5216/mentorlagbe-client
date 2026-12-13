import { PageHeader } from "@/components/dashboard/ui"
import { TuitionManager } from "@/components/tutor/tuition-manager"

export const metadata = { title: "My tuitions" }

export default function MyTuitionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Tutor"
        title="My tuition posts"
        description="Edit, pause or delete your batches. Edits send a post back through admin approval."
      />
      <div className="mt-6">
        <TuitionManager />
      </div>
    </div>
  )
}
