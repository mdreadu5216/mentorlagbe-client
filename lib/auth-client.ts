import { inferAdditionalFields } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

import type { auth } from "@/lib/auth"

/**
 * Same-origin client: no `baseURL` needed, so it works in the browser without
 * exposing server-only env vars through a NEXT_PUBLIC_ prefix.
 *
 * `inferAdditionalFields` teaches the client about the custom `role` field
 * declared in `lib/auth.ts` (type-only import, erased at build time).
 */
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, useSession } = authClient
