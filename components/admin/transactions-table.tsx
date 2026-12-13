"use client"

import { BanknoteIcon, ReceiptTextIcon } from "lucide-react"

import { DataState, StatCard } from "@/components/dashboard/ui"
import { formatDate, formatUsd, roleLabel } from "@/lib/format"
import type { PaymentRow } from "@/lib/types"
import { useApiData } from "@/lib/use-api"

type PaymentsResponse = {
  items: PaymentRow[]
  totalRevenue: number
}

export function TransactionsTable() {
  const { data, loading, error, reload } = useApiData<PaymentsResponse>("/admin/payments")

  const items = data?.items ?? []
  const revenue = data?.totalRevenue ?? 0

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {/* PageHeader is rendered by the page; these cards summarise the ledger. */}
        <StatCard
          label="Recorded revenue"
          value={formatUsd(revenue)}
          hint="Sum of every successful payment"
          icon={BanknoteIcon}
        />
        <StatCard
          label="Transactions"
          value={items.length}
          hint="Most recent 200 payments"
          icon={ReceiptTextIcon}
          tone="sky"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-border/70 bg-card">
        <table className="w-full min-w-[52rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border/60 text-left text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
              <th className="px-4 py-3 font-semibold">User</th>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Transaction</th>
              <th className="px-4 py-3 font-semibold">Paid</th>
            </tr>
          </thead>
          <tbody>
            {loading || error ? (
              <tr>
                <td colSpan={5} className="p-4">
                  <DataState loading={loading} error={error} onRetry={reload} rows={4} />
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No payments recorded yet. Demo checkouts appear here instantly.
                </td>
              </tr>
            ) : (
              items.map((payment) => (
                <tr key={payment.id} className="border-b border-border/40 last:border-b-0">
                  <td className="px-4 py-3">
                    <p className="font-medium">{payment.userName}</p>
                    <p className="text-xs text-muted-foreground">
                      {payment.userEmail} · {roleLabel(payment.userRole)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-sm">{payment.planName}</td>
                  <td className="px-4 py-3 font-medium">
                    {payment.currency === "usd"
                      ? formatUsd(payment.amount)
                      : `${payment.amount} ${payment.currency.toUpperCase()}`}
                  </td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-muted px-1.5 py-0.5 text-[0.7rem] text-muted-foreground">
                      {payment.transactionId.slice(0, 18)}…
                    </code>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {formatDate(payment.paidAt, true)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
