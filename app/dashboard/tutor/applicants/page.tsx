import { PageHeader } from "@/components/dashboard/ui"
import { ApplicantBoard } from "@/components/tutor/applicant-board"

export const metadata = { title: "Applicants" }

export default function ApplicantsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Tutor"
        title="Applicant management"
        description="Review every student application, check their schedule and accept or decline in one click."
      />
      <div className="mt-6">
        <ApplicantBoard />
      </div>
    </div>
  )
}
