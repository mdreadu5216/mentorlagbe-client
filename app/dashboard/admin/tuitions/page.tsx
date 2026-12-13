import { PageHeader } from "@/components/dashboard/ui"
import { TuitionApprovals } from "@/components/admin/tuition-approvals"

export const metadata = { title: "Tuition approvals" }

type SearchParams = Promise<Record<string, string | string[] | undefined>>

export default async function AdminTuitionsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const raw = Array.isArray(params.status) ? params.status[0] : params.status
  const initialStatus =
    raw === "pending" || raw === "approved" || raw === "rejected" ? raw : "all"

  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="Tuition approvals"
        description="Every published or edited batch waits here until a moderator approves it."
      />
      <div className="mt-6">
        <TuitionApprovals initialStatus={initialStatus} />
      </div>
    </div>
  )
}
