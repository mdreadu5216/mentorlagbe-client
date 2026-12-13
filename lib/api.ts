export const API_ORIGIN = (process.env.API_URL ?? "http://localhost:5000").replace(/\/$/, "")

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE"
  body?: unknown
  token?: string | null
  signal?: AbortSignal
}

async function readJson(response: Response) {
  const text = await response.text()

  if (!text) return null

  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

/**
 * Browser-side request through the Next.js `/api` rewrite (same origin).
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {}

  if (options.body !== undefined) headers["Content-Type"] = "application/json"
  if (options.token) headers.Authorization = `Bearer ${options.token}`

  const response = await fetch(`/api${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
    credentials: "include",
  })

  const payload = (await readJson(response)) as { message?: string } | null

  if (!response.ok) {
    throw new ApiError(response.status, payload?.message ?? "Request failed. Please try again.")
  }

  return payload as T
}

/**
 * Server-component request straight to Express. Swallows network errors so a
 * slow API never turns a marketing page into a 500.
 */
export async function serverRequest<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_ORIGIN}/api${path}`, { cache: "no-store" })

    if (!response.ok) return null

    return (await response.json()) as T
  } catch {
    return null
  }
}

export function buildQuery(params: Record<string, string | number | undefined | null>) {
  const search = new URLSearchParams()

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "" || value === "all") continue
    search.set(key, String(value))
  }

  const query = search.toString()
  return query ? `?${query}` : ""
}
