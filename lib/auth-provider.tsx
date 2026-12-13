"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

import { apiRequest, ApiError } from "@/lib/api"
import { authClient } from "@/lib/auth-client"
import type { SessionUser } from "@/lib/types"

const TOKEN_KEY = "mentorlagbe.token"

type AuthContextValue = {
  user: SessionUser | null
  token: string | null
  ready: boolean
  /** Validates the stored JWT, or exchanges the BetterAuth cookie when it is gone or rejected. Pass `true` right after sign-in/sign-up to ignore a token from the previous account. */
  refresh: (force?: boolean) => Promise<SessionUser | null>
  signOut: () => Promise<void>
  setUser: (user: SessionUser | null) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async (force = false) => {
    const stored = force ? null : window.localStorage.getItem(TOKEN_KEY)

    if (force) window.localStorage.removeItem(TOKEN_KEY)

    if (stored) {
      try {
        const { user: fresh } = await apiRequest<{ user: SessionUser }>("/users/me", {
          token: stored,
        })
        setToken(stored)
        setUser(fresh)
        return fresh
      } catch (error) {
        // Only discard a token the API actively rejected. A dropped connection
        // or a cold server must not sign the user out.
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          window.localStorage.removeItem(TOKEN_KEY)
        }
      }
    }

    try {
      const session = await apiRequest<{ token: string; user: SessionUser }>("/auth/token")
      window.localStorage.setItem(TOKEN_KEY, session.token)
      setToken(session.token)
      setUser(session.user)
      return session.user
    } catch {
      setToken(null)
      setUser(null)
      return null
    }
  }, [])

  useEffect(() => {
    let active = true

    const bootstrap = async () => {
      await refresh()
      if (active) setReady(true)
    }

    void bootstrap()

    return () => {
      active = false
    }
  }, [refresh])

  const signOut = useCallback(async () => {
    try {
      await authClient.signOut()
    } catch {
      // Ignore network errors: local state is cleared regardless.
    }

    window.localStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, token, ready, refresh, signOut, setUser }),
    [user, token, ready, refresh, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside the AuthProvider.")
  }

  return context
}
