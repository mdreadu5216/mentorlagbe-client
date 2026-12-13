export function formatTaka(value: number) {
  return `৳${value.toLocaleString("en-BD")}`
}

export function formatUsd(value: number) {
  return `$${value.toFixed(0)}`
}

export function formatDate(value: string | Date, withTime = false) {
  const date = typeof value === "string" ? new Date(value) : value

  if (Number.isNaN(date.getTime())) return "—"

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  })
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

export function roleLabel(role: string) {
  if (role === "tutor") return "Tutor"
  if (role === "admin") return "Admin"
  return "Student"
}
