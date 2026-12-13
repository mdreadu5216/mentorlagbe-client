"use client"

import { useState } from "react"
import { SearchIcon, ShieldCheckIcon } from "lucide-react"
import { toast } from "sonner"

import { DataState } from "@/components/dashboard/ui"
import { StatusBadge } from "@/components/status-badge"
import { UserAvatar } from "@/components/user-avatar"
import { Button } from "@/components/ui/button"
import { apiRequest, ApiError, buildQuery } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"
import { formatDate, roleLabel } from "@/lib/format"
import type { AdminUser, Pagination, Role } from "@/lib/types"
import { useApiData } from "@/lib/use-api"
import { cn } from "@/lib/utils"

const roles: Array<{ value: "" | Role; label: string }> = [
  { value: "", label: "All roles" },
  { value: "student", label: "Students" },
  { value: "tutor", label: "Tutors" },
  { value: "admin", label: "Admins" },
]

export function UsersTable() {
  const { token, user: currentUser } = useAuth()
  const [query, setQuery] = useState("")
  const [role, setRole] = useState<"" | Role>("")
  const [page, setPage] = useState(1)
  const [busy, setBusy] = useState<string | null>(null)

  const path = `/admin/users${buildQuery({ q: query, role, page, limit: 10 })}`
  const { data, loading, error, reload } = useApiData<{
    items: AdminUser[]
    pagination: Pagination
  }>(path)

  const total = data?.pagination.total ?? 0
  const items = data?.items ?? []
  const totalPages = data?.pagination.pages ?? 1

  async function changeRole(target: AdminUser, nextRole: Role) {
    if (!token) return

    setBusy(target.id)

    try {
      await apiRequest(`/admin/users/${target.id}/role`, {
        method: "PATCH",
        token,
        body: { role: nextRole },
      })
      toast.success(`${target.name} is now a ${nextRole}.`)
      await reload()
    } catch (caught) {
      toast.error(caught instanceof ApiError ? caught.message : "Could not change this role.")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <form
        className="grid gap-2 rounded-2xl border border-border/70 bg-card p-3 sm:grid-cols-[1.6fr_1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault()
          setPage(1)
          void reload()
        }}
      >
        <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search users</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Search name or email"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
        </label>

        <label className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
          <span className="sr-only">Filter by role</span>
          <select
            value={role}
            onChange={(event) => {
              setRole(event.target.value as "" | Role)
              setPage(1)
            }}
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm outline-none"
          >
            {roles.map((item) => (
              <option key={item.value || "all"} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <Button type="submit" className="h-11 rounded-xl px-5">
          Search
        </Button>
      </form>

      <p className="mt-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{total}</span>{" "}
        {total === 1 ? "account" : "accounts"} found
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-border/70 bg-card">
        <table className="w-full min-w-[46rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border/60 text-left text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">
              <th className="px-4 py-3 font-semibold">Account</th>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">Joined</th>
              <th className="px-4 py-3 font-semibold">Role</th>
            </tr>
          </thead>
          <tbody>
            {loading || error ? (
              <tr>
                <td colSpan={4} className="p-4">
                  <DataState loading={loading} error={error} onRetry={reload} rows={4} />
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No accounts matched this search.
                </td>
              </tr>
            ) : (
              items.map((row) => {
                const isSelf = row.id === currentUser?.id

                return (
                  <tr key={row.id} className="border-b border-border/40 last:border-b-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <UserAvatar name={row.name} image={row.image} className="size-8" />
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 truncate font-medium">
                            {row.name}
                            {row.role === "admin" ? (
                              <ShieldCheckIcon
                                className="size-3.5 shrink-0 text-brand"
                                aria-label="Admin"
                              />
                            ) : null}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">{row.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={row.plan} />
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatDate(row.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      {isSelf ? (
                        <span className="rounded-full bg-muted px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide uppercase">
                          {roleLabel(row.role)} (you)
                        </span>
                      ) : (
                        <select
                          value={row.role}
                          disabled={busy === row.id}
                          onChange={(event) => changeRole(row, event.target.value as Role)}
                          aria-label={`Change role for ${row.name}`}
                          className={cn(
                            "cursor-pointer rounded-full border border-border/70 bg-background px-2.5 py-1 text-xs font-medium outline-none focus-visible:border-brand/60",
                            busy === row.id && "opacity-60"
                          )}
                        >
                          <option value="student">Student</option>
                          <option value="tutor">Tutor</option>
                          <option value="admin">Admin</option>
                        </select>
                      )}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-full px-4"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            Page {data?.pagination.page ?? page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-full px-4"
            disabled={page >= totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            Next
          </Button>
        </nav>
      ) : null}
    </div>
  )
}
