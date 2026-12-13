import { PageHeader } from "@/components/dashboard/ui"
import { UsersTable } from "@/components/admin/users-table"

export const metadata = { title: "Users" }

export default function AdminUsersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="User management"
        description="Search every account and move people between student, tutor and admin roles."
      />
      <div className="mt-6">
        <UsersTable />
      </div>
    </div>
  )
}
