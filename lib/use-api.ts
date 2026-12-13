"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { ApiError, apiRequest } from "@/lib/api"
import { useAuth } from "@/lib/auth-provider"

type Entry<T> = {
  key: string
  data: T | null
  error: string | null
}

/**
 * Fetches a protected API route with the current JWT. State is keyed by
 * request path + token so switching tabs never shows the wrong payload, and
 * `reload` simply bumps a nonce to refetch the current key.
 */
export function useApiData<T>(path: string | null, enabled = true) {
  const { token, ready } = useAuth()
  const [entry, setEntry] = useState<Entry<T> | null>(null)
  const [nonce, setNonce] = useState(0)

  const requestKey = path && token ? `${path}::${token}` : null

  useEffect(() => {
    if (!ready || !enabled || !path || !token || !requestKey) return

    let ignore = false
    const controller = new AbortController()

    const run = async () => {
      try {
        const data = await apiRequest<T>(path, { token, signal: controller.signal })
        if (!ignore) setEntry({ key: requestKey, data, error: null })
      } catch (caught) {
        if (ignore || controller.signal.aborted) return
        setEntry({
          key: requestKey,
          data: null,
          error: caught instanceof ApiError ? caught.message : "Could not load this data.",
        })
      }
    }

    void run()

    return () => {
      ignore = true
      controller.abort()
    }
  }, [ready, enabled, path, token, requestKey, nonce])

  const current = useMemo(
    () => (entry && entry.key === requestKey ? entry : null),
    [entry, requestKey]
  )

  const reload = useCallback(async () => {
    setNonce((value) => value + 1)
  }, [])

  const setData = useCallback(
    (data: T | null) => {
      if (requestKey) setEntry({ key: requestKey, data, error: null })
    },
    [requestKey]
  )

  return {
    data: current?.data ?? null,
    loading: Boolean(ready && enabled && requestKey) && !current,
    error: current?.error ?? null,
    reload,
    setData,
  }
}
