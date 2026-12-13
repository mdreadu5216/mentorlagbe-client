import { PageHeader } from "@/components/dashboard/ui"
import { TransactionsTable } from "@/components/admin/transactions-table"

export const metadata = { title: "Transactions" }

export default function AdminTransactionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="Payments and transactions"
        description="Every Stripe or demo checkout recorded in the payments collection."
      />
      <div className="mt-6">
        <TransactionsTable />
      </div>
    </div>
  )
}
