"use client"

import { inferAdditionalFields } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

/**
 * Same-origin BetterAuth client. The Next.js rewrite proxies `/api/auth/*` to
 * the Express server, so no baseURL or cross-origin cookie setup is needed.
 */
export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        role: { type: "string", required: false },
        plan: { type: "string", required: false },
        phone: { type: "string", required: false },
        bio: { type: "string", required: false },
      },
    }),
  ],
})

export const { signIn, signUp, signOut, useSession } = authClient
