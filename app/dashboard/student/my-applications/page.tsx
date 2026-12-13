import { PageHeader } from "@/components/dashboard/ui"
import { StudentApplicationsPanel } from "@/components/student/applications-panel"

export const metadata = { title: "My applications" }

export default function StudentApplicationsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Student"
        title="My applications"
        description="Every application you have sent, with live status, schedules and tutor contact details."
      />
      <div className="mt-6">
        <StudentApplicationsPanel />
      </div>
    </div>
  )
}
