# MentorLagbe — client

Next.js 16 app for **MentorLagbe**, a role-based tuition and mentorship marketplace. Students browse admin-approved batches and apply, tutors publish batches and manage applicants, and admins moderate the catalogue, manage roles and review payments.

The API lives in the sibling `mentorlagbe-server` repository (Express + MongoDB + BetterAuth + JWT + Stripe). This client proxies `/api/*` and `/uploads/*` to it, so the browser and API always share an origin.

## Stack

- **Next.js 16** (App Router, Turbopack) with React 19
- **Tailwind CSS v4** design tokens with an emerald/cream brand and a dark/light toggle
- **BetterAuth** client for email/password sessions, then a JWT stored in `localStorage`
- **Sonner** for toasts, **lucide-react** for icons, base-ui/shadcn primitives
- Server components for public pages, client components for dashboards

## Quick start

```bash
# 1) start the API first
cd ../mentorlagbe-server
npm install
npm run seed
npm run dev

# 2) start the client
cd ../mentorlagbe-client
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```

Production mode:

```bash
cd ../mentorlagbe-server && npm run build && node dist/index.js
cd ../mentorlagbe-client && npm run build && npm run start
```

## Environment

| Variable | Purpose |
| --- | --- |
| `API_URL` | Express origin used by the server components and the `/api` rewrite (default `http://localhost:5000`) |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for metadata (default `http://localhost:3000`) |

`next.config.ts` rewrites:

- `/api/:path*` → `${API_URL}/api/:path*`
- `/uploads/:path*` → `${API_URL}/uploads/:path*`

## Live URLs

| Target | URL |
| --- | --- |
| Local client | http://localhost:3000 |
| Local API | http://localhost:5000 |
| Production client | _Add the deployed Vercel URL here_ |
| Production API | _Add the deployed Render / Railway URL here_ |

The client is ready for Vercel: set `API_URL` to the public API origin and `NEXT_PUBLIC_SITE_URL` to the public client origin. On the server, point `CLIENT_URL` and `BETTER_AUTH_URL` at the deployed client origin, then add the API `/api/stripe/webhook` endpoint to Stripe.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@mentorlagbe.com` | `Admin@12345` |
| Tutor | `ayesha.rahman@mentorlagbe.com` | `Password@123` |
| Student | `maliha.chowdhury@example.com` | `Password@123` |

All seeded tutors and students share `Password@123`. See the server README for the full list.

## Key features

- **Role-based accounts** — student/tutor sign-up, admin-created admins, role badges and guarded dashboards.
- **Admin-approved catalogue** — only approved and active tuitions reach the public site.
- **Server-side discovery** — keyword search, subject/class/mode filters, sorting and MongoDB pagination.
- **Applications** — students apply with phone, schedule and note; duplicate applications are blocked; tutors accept or decline.
- **Bookmarks** — saved batches with the free plan capped at five.
- **Reviews** — accepted students leave a 1–5 star rating and feedback.
- **Pro plans** — Stripe Checkout ($15 tutor / $10 student) with webhook/session sync, plus a demo upgrade when no Stripe key is configured.
- **Uploads** — banner and avatar files go to ImgBB, or local storage in demo mode.
- **Moderation** — admins approve/reject posts, change roles and review revenue.
- **Polish** — responsive layout, equal-height cards, dark/light theme, skeleton loading, 404/error pages and sonner toasts.

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero, platform stats, newest batches, how it works, subjects, testimonials, plans |
| `/tuitions` | Server-rendered search with subject/class/mode filters, sorting and pagination |
| `/tuitions/[id]` | Full batch detail, tutor profile, apply form and save-for-later |
| `/pricing` | Free vs Pro comparison, Stripe (or demo) checkout and FAQ |
| `/how-it-works` | Student, tutor and admin flows |
| `/sign-in`, `/sign-up` | BetterAuth email/password with student/tutor role choice |
| `/payment/success`, `/payment/cancel` | Checkout return pages (demo flow completes the upgrade) |
| `/dashboard` | Redirects to the role home |
| `/dashboard/student` | Stats, latest applications, plan card |
| `/dashboard/student/my-applications` | Status tabs, withdraw, leave a review after acceptance |
| `/dashboard/student/saved` | Bookmarked batches with remove |
| `/dashboard/tutor` | Stats and newest applicants |
| `/dashboard/tutor/post-tuition` | Create a batch with banner upload |
| `/dashboard/tutor/my-tuitions` | Edit, pause, reopen or delete posts |
| `/dashboard/tutor/applicants` | Accept/decline applications with contact details |
| `/dashboard/admin` | Platform stats and moderation snapshot |
| `/dashboard/admin/users` | Search, filter and change roles |
| `/dashboard/admin/tuitions` | Approve or reject posts by status |
| `/dashboard/admin/transactions` | Payment ledger and revenue |
| `/dashboard/profile` | Name, phone, bio and avatar upload |

## Demo mode

When the server has no Stripe or ImgBB keys:

- **Stripe** — checkout returns a local demo URL; the success page records a payment and upgrades the account to Pro.
- **ImgBB** — uploads are written to the server's `uploads/` folder and served from `/uploads/<file>`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (includes React Compiler rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `node scripts/generate-banners.mjs` | Regenerate the 14 SVG tuition banners in `public/tuitions/` |

## Packages used

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | App Router, server components and the client runtime |
| `better-auth` | Email/password sessions against the Express BetterAuth handler |
| `tailwindcss`, `tw-animate-css` | Design tokens, dark mode and animations |
| `@base-ui/react`, `class-variance-authority`, `cn` | Accessible primitives and class composition |
| `lucide-react` | Icon set |
| `sonner` | Toast notifications for every form and mutation |
| `next-themes` | Dark/light theme switching |
| `mongodb`, `express`, `stripe` (server app) | MongoDB driver, REST API and Checkout sessions |

## Structure

```
app/            routes (public + dashboard) and loading/error/not-found states
components/     auth, dashboard, tutor, student, admin, tuition, pricing, ui
lib/            typed API client, auth provider, hooks, formatting, shared types
public/         tutor portraits and generated tuition banners
scripts/        deterministic SVG banner generator
```
