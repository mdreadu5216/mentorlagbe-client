import { PageHeader } from "@/components/dashboard/ui"
import { TuitionForm } from "@/components/tutor/tuition-form"

export const metadata = { title: "Post a tuition" }

export default function PostTuitionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Tutor"
        title="Post a new tuition batch"
        description="Add the details students need to decide: subject, level, fee, schedule and a banner. Posts go live after admin approval."
      />
      <div className="mt-6">
        <TuitionForm />
      </div>
    </div>
  )
}
