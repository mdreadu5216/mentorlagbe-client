"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { DataState, PageHeader } from "@/components/dashboard/ui"
import { TuitionForm } from "@/components/tutor/tuition-form"
import { useAuth } from "@/lib/auth-provider"
import type { TuitionDetail } from "@/lib/types"
import { useApiData } from "@/lib/use-api"

export default function EditTuitionPage() {
  const params = useParams<{ id: string }>()
  const { token } = useAuth()
  const id = params?.id
  const { data, loading, error, reload } = useApiData<{ tuition: TuitionDetail }>(
    id ? `/tuitions/${id}` : null
  )

  return (
    <div>
      <Link
        href="/dashboard/tutor/my-tuitions"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
        Back to my tuitions
      </Link>

      <PageHeader
        className="mt-3"
        eyebrow="Tutor"
        title="Edit tuition post"
        description="Saving changes moves this batch back to the admin approval queue before it is public again."
      />

      <div className="mt-6">
        <DataState loading={loading && Boolean(token)} error={error} onRetry={reload} rows={3} />
        {data?.tuition ? <TuitionForm tuition={data.tuition} /> : null}
      </div>
    </div>
  )
}
