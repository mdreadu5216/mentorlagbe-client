import type { NextConfig } from "next"

const apiUrl = (process.env.API_URL ?? "http://localhost:5000").replace(/\/$/, "")

const nextConfig: NextConfig = {
  // Proxy the Express API through the Next.js origin so BetterAuth cookies and
  // JWT requests stay same-origin in every environment.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${apiUrl}/api/:path*` },
      { source: "/uploads/:path*", destination: `${apiUrl}/uploads/:path*` },
    ]
  },
}

export default nextConfig
