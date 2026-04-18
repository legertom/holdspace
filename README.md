# Holdspace

A clickable frontend prototype of **Holdspace**, a practice-management web app for doulas focused on Carrot and Maven reimbursement.

This is an investor demo — _not_ a production app. All data is mock data; no backend, no auth, no real payments, no real PDF generation.

## Stack

- Next.js 16 (App Router, Turbopack, React 19.2)
- TypeScript (strict)
- Tailwind CSS v4 (CSS-first config via `@theme`)
- Radix UI primitives + custom components in `src/components/ui/*`
- `motion` (Framer Motion) for the Carrot-modal reveal
- `date-fns` for date formatting
- `Fraunces` (display) + `Manrope` (UI) via `next/font/google`
- `sonner` for toasts

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the landing page links straight into `/dashboard`. Assume you're signed in as Amara Okoye (the demo doula).

## Production build

```bash
npm run build
npm start
```

## Deploy

`vercel --prod` from the repo root. No env vars required.

## The demo flow

The single moment the demo is built around:

1. Open `/clients/c1` (Maya Chen — Carrot via Spotify).
2. Click **Generate Carrot package** (top-right, terra accent).
3. The modal animates through three steps: **Configure → Generating → Preview**.
4. Step 3 shows a styled superbill and a Carrot-compatible attestation side-by-side.
5. Hitting **Mark as submitted** updates her reimbursement status, adds a document to her Documents tab, and logs an event on the dashboard activity feed.

There's a Maven variant on `/clients/c2` (Jordan Rivera) — simpler, invoice-only.

## Route map

```
/                         Landing page
/dashboard                Greeting, stats, upcoming, activity, attention list
/clients                  Table of all clients with filters
/clients/:id              Client detail — tabs for Overview/Services/Documents/Benefits/Notes
/appointments             Week grouped view + booking-link aside
/benefits                 Cross-client reimbursement tracker
/invoices                 Invoice list + stub "new invoice" dialog
/credentials              Credential vault with expiration warnings
/settings                 Profile / practice settings
/book/:slug               Public booking page (try /book/amara)
```

## What's mocked

Everything non-read-only. Explicitly:

- **Auth** — no login. `/dashboard` assumes Amara is signed in.
- **Database** — all data lives in `src/lib/mock/*.ts` and a React-context store (`src/lib/store.tsx`). State survives the session but not reloads.
- **Generate Carrot package** — the "generated document" is a styled HTML preview. **Download PDF** only fires a toast.
- **Send to client** — fires a toast. No email.
- **Add client / Log service / New invoice / Add credential** — dialogs look complete, but submission only toasts and closes.
- **Advance reimbursement state** — real (updates the in-memory store), but there's no provider integration.
- **Search bar** (topbar) — styled, non-functional.
- **Notifications bell** — styled, non-functional.
- **Messaging** — explicitly disabled with a tooltip pointing to a HIPAA-compliant tool.
- **Booking page** — static calendar grid; request submission fires a toast.
- **Settings save** — fires a toast. Changes don't persist across reload.

## Design system

Tokens live in `src/app/globals.css` under `@theme`. Everything — colors, fonts, radii — flows from there. Aesthetic direction: warm editorial, cream + moss + terra, Fraunces display, Manrope UI, no drop shadows, no generic SaaS gradients, no emojis.

## Known deferrals

Search the codebase for `TODO(post-mvp)` or see §15 of the build plan for the full list.
