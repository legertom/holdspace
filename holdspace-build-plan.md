# Holdspace — Frontend Prototype Build Plan

> Spec for Claude Code to build a click-through frontend-only prototype of **Holdspace**, a practice-management web app for doulas focused on Carrot and Maven reimbursement. For an investor demo. No real backend.

---

## 1. Goal

Build a polished, clickable Next.js 16 frontend that demonstrates the Holdspace product flow end-to-end. Deployable to Vercel Hobby. No database, no auth, no Stripe, no real PDF generation, no email. All data is mock data imported from TypeScript files. The app should feel real enough that an investor believes this is a product being built — not a Figma mockup.

The single most important moment in the demo is **"Generate Carrot Package"**: the user clicks one button on a client profile, and a modal animates through a preview of a superbill and a Carrot-compatible attestation, with the client's service log, doula credentials, and date range pre-filled. This is the wedge. Spend disproportionate polish here.

---

## 2. Out of Scope (Do NOT Build)

- No database connections. No Drizzle, no Neon, no Supabase.
- No authentication flow. Assume the user is already logged in as the demo doula.
- No API routes, no Server Actions that mutate anything. Mutations use `useState` only.
- No real Stripe. Invoice screens show mock statuses.
- No real PDF generation. The "generated package" is a styled HTML preview that looks like a PDF.
- No real email or SMS. "Send to client" buttons show a toast and update local state.
- No messaging/chat feature. Skip entirely.
- No team features or client sharing. Single-user only.
- No file upload that actually uploads. Credential uploads use mock file data.
- No third-party analytics, error tracking, or logging.

---

## 3. Stack

- **Next.js 16** (App Router, Turbopack, React Compiler enabled)
- **React 19.2** (defaults from Next 16)
- **TypeScript** strict mode
- **Tailwind CSS v4** with CSS-first config (no `tailwind.config.js` — use `@theme` in globals.css)
- **shadcn/ui** components, installed per-component as needed (Button, Card, Dialog, Sheet, Tabs, Badge, Avatar, Input, Label, Select, Separator, Table, Toast/Sonner, Tooltip, Progress, ScrollArea, DropdownMenu)
- **lucide-react** for icons
- **Framer Motion** (`motion`) for the Carrot modal reveal and a few page transitions — keep motion restrained
- **date-fns** for date formatting
- **Fraunces** (Google Fonts) for display, **Manrope** for UI/body — load via `next/font/google`

Use `create-next-app@latest` with TypeScript, Tailwind, App Router, and `src/` directory. Accept the AGENTS.md scaffold it offers.

---

## 4. Brand & Design System

### 4.1 Name and placeholder copy

Product name: **Holdspace**
Tagline: *The practice OS for modern doula care.*
Demo doula: Amara Okoye, CD(DONA), CPD — practice name "Okoye Birth & Postpartum," based in Brooklyn, NY.

### 4.2 Aesthetic direction

Warm editorial. Think premium stationery brand meets clinical trustworthiness. Generous whitespace, confident serif display type, restrained color. NOT generic SaaS — avoid bright blues, purple gradients, Inter, and Dribbble-style cards with drop shadows. Favor thin hairline borders over heavy shadows. Cards can be flat with subtle cream fills.

### 4.3 Color tokens (define in `globals.css` via `@theme`)

```
--color-cream-50:  #FBF7F0   /* app background */
--color-cream-100: #F5EFE4   /* card surfaces, sidebar */
--color-cream-200: #EBE3D3   /* hover, dividers */
--color-moss-700:  #3A4A36   /* primary text on cream */
--color-moss-800:  #2C3A29   /* primary button, headings */
--color-moss-900:  #1F2A1D
--color-terra-500: #C4652E   /* accent: CTAs, active states */
--color-terra-600: #A8531F
--color-blush-200: #F1DDD1   /* soft tags, pregnancy progress fills */
--color-blush-300: #E8C6B2
--color-espresso:  #2A1F1A   /* body text */
--color-ink-muted: #6B5D52   /* secondary text */
--color-ok:        #5A7A4E
--color-warn:      #B8863A
```

Dark mode is out of scope. Ship light-mode only.

### 4.4 Typography

```
--font-display: 'Fraunces', 'Georgia', serif
--font-sans:    'Manrope', system-ui, sans-serif
```

- Page titles and card titles: Fraunces, weight 500, slight letter-spacing: -0.01em
- All UI text and body: Manrope
- Numbers in stat cards: Fraunces, weight 400, large (e.g., `text-5xl`)
- Avoid Fraunces below 14px — it loses character

### 4.5 Component conventions

- Borders: `1px solid var(--color-cream-200)`; rounded corners use `rounded-xl` for cards and `rounded-lg` for inputs/buttons
- Cards: cream-100 background, cream-200 border, no shadow
- Primary button: moss-800 bg, cream-50 text
- Secondary button: transparent bg, moss-800 border
- Destructive actions are rare; use terra-600 sparingly
- Status pills: pill-shaped, colored bg tint + dark text (e.g., Carrot → blush-200 bg + moss-800 text)
- Avatars are initials on blush-200 with moss-800 text, never photos

---

## 5. File Structure

```
src/
  app/
    (marketing)/
      page.tsx                          # Landing page
    (app)/
      layout.tsx                        # Sidebar + topbar shell
      dashboard/
        page.tsx
      clients/
        page.tsx                        # List
        [clientId]/
          page.tsx                      # Detail
      appointments/
        page.tsx
      benefits/
        page.tsx                        # Reimbursement tracker across all clients
      invoices/
        page.tsx
      credentials/
        page.tsx
      settings/
        page.tsx
    book/
      [slug]/
        page.tsx                        # Public booking page (e.g., /book/amara)
    layout.tsx                          # Root, loads fonts
    globals.css
  components/
    shell/
      Sidebar.tsx
      Topbar.tsx
    dashboard/
      StatCard.tsx
      UpcomingList.tsx
      ActivityFeed.tsx
    clients/
      ClientCard.tsx
      ClientTable.tsx
      PregnancyProgress.tsx             # the little arc/bar visual
      BenefitBadge.tsx
      ServiceLogTable.tsx
    benefits/
      CarrotPackageModal.tsx            # THE HERO COMPONENT
      SuperbillPreview.tsx
      AttestationPreview.tsx
      MavenInvoicePreview.tsx
      ReimbursementStatusPill.tsx
    ui/                                 # shadcn/ui installs here
  lib/
    mock/
      doula.ts
      clients.ts
      service-logs.ts
      appointments.ts
      activity.ts
      credentials.ts
      index.ts                          # barrel export
    utils.ts
    format.ts                           # currency, date, duration helpers
  types/
    index.ts                            # Client, ServiceLog, Credential, etc.
```

Keep data access behind `lib/mock/` with functions like `getClients()`, `getClient(id)`, `getServiceLogsForClient(id)`. Even though it's all sync, wrap calls in `async` functions returning promises. This way swapping to Drizzle later is a drop-in.

---

## 6. Type Definitions (`src/types/index.ts`)

```ts
export type BenefitProvider = 'Carrot' | 'Maven' | 'Progyny' | 'Out of pocket';

export type ReimbursementStatus =
  | null
  | 'not-submitted'
  | 'ready'
  | 'submitted'
  | 'under-review'
  | 'reimbursed'
  | 'denied';

export interface Client {
  id: string;
  name: string;
  initials: string;
  pronouns: string;
  email: string;
  phone: string;
  neighborhood: string;
  pregnancyWeeks: number | null;     // null if postpartum-only
  postpartumWeeks?: number;
  dueDate: string;                    // ISO
  careType: 'Birth' | 'Postpartum' | 'Birth + Postpartum';
  benefit: BenefitProvider;
  benefitEmployer: string | null;
  package: string;
  packageValue: number;               // cents or dollars — pick and document; use dollars
  status: 'active' | 'completed' | 'archived';
  nextAppointment: { date: string; time: string; type: string } | null;
  hoursLogged: number;
  reimbursementStatus: ReimbursementStatus;
  reimbursementAmount: number;
  notes: string;
  lastContact: string;
  joinedDate: string;
  tags: string[];
}

export interface ServiceLog {
  id: string;
  clientId: string;
  date: string;                       // ISO
  type: string;
  code: string;                       // internal service code
  hours: number;
  rate: number;                       // $/hr
  billable: boolean;
  notes: string;
}

export interface Credential {
  id: string;
  body: string;                       // e.g., "DONA International"
  type: string;
  number: string;
  expires: string;
  verified: boolean;
  acceptedBy: BenefitProvider[];
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  clientId: string;
  clientName: string;
  type: string;
  location: string;
  duration: number;                   // minutes
}
```

---

## 7. Mock Data Seeds

Populate the following. Use these names and details verbatim so the demo feels consistent. All numbers in US dollars.

**Doula:** Amara Okoye, CD(DONA) CPD, practice "Okoye Birth & Postpartum," Brooklyn NY, booking slug `amara`.

**Credentials:** Three entries — DONA Birth (exp 2027-03-15, accepted by Carrot/Maven/Progyny), DONA Postpartum (exp 2026-11-02, accepted by all three), CM&F Liability Insurance (exp 2026-09-30, acceptedBy empty).

**Clients (4):**

1. **Maya Chen** (she/her) — 36 weeks, due 2026-05-24, Park Slope, Carrot via Spotify, "Full Birth + 4wk Postpartum" $3,200, status active, 14 hrs logged, reimbursement `not-submitted`, first-time parent, hypnobirthing interest.
2. **Jordan Rivera** (they/them) — 2 weeks postpartum (baby Avi born Apr 3), Crown Heights, Maven via Stripe, "6 weeks overnight support" $4,800, 96 hrs logged, reimbursement `ready`. This is the client the demo hero flow operates on.
3. **Sasha Weintraub** (she/her) — 14 weeks, due 2026-10-18, Ditmas Park, out of pocket, "Full Birth Package" $2,400, 1.5 hrs logged, reimbursement `null`, first-time parent.
4. **Priya Desai** (she/her) — 8 weeks postpartum, Kensington, Carrot via Airbnb, "8 weeks postpartum (daytime)" $3,600, 160 hrs logged, reimbursement `reimbursed`, status `completed`. Used to show a completed lifecycle.

**Service logs:** Eight entries for Maya (prenatal visits from Dec 2025 through Apr 14, 2026, $150/hr). Eleven entries for Jordan (overnight + day postpartum visits Apr 5–18, $50/hr). One entry for Sasha (Apr 2 consultation). One entry for Priya (sample completed).

**Upcoming appointments:** Four across the coming week — Maya prenatal, Jordan overnight, Sasha intake, Maya hospital tour.

**Activity feed:** Mix of events like "Carrot package ready for Jordan Rivera — 10 min ago," "Priya Desai reimbursement confirmed — $3,600, yesterday," "Logged overnight support, 2 days ago," "Maya Chen signed contract, Apr 10," etc. Six to eight items.

---

## 8. Routes & Screens

### 8.1 `/` — Landing page (marketing)

One-page scroll. Sections:
1. **Hero:** Wordmark, tagline, CTA "Start free" + "See a demo" (both link to `/dashboard`). Background is cream-50 with a subtle serif display headline like "Doula care, without the paperwork tax." Brief subhead about Carrot and Maven.
2. **Problem statement:** Three short cards — "30 minutes per Carrot client," "Every platform says 'not for doulas,'" "Reimbursement tracking in spreadsheets."
3. **Product preview:** Large cropped screenshot/illustration slot (leave a placeholder SVG). Caption: "Holdspace generates Carrot and Maven paperwork in one click."
4. **Features grid:** 6 cells — Client CRM, Benefits-ready documentation, Service logging, Credential vault, Booking pages, Invoicing. Icons from lucide.
5. **Testimonial (fictional but realistic):** Quote from a doula persona.
6. **CTA footer:** "Spend more time with families. Less with paperwork."

No signup form. All "Start free" buttons go to `/dashboard`.

### 8.2 App shell — `(app)/layout.tsx`

Fixed left sidebar (240px), cream-100 bg, cream-200 right border. Contains:
- Wordmark `Holdspace` top
- Nav items: Dashboard, Clients, Appointments, Benefits, Invoices, Credentials, Settings
- Active item has moss-800 bg pill and cream-50 text
- Bottom: doula avatar + name, small dropdown chevron (opens mock menu with "Copy booking link," "Sign out" — non-functional)

Topbar (sticky, 64px): breadcrumb on left, search input center (non-functional but styled), notification bell right.

Main content area: cream-50 bg, max-width 1280px, padding `px-8 py-8`.

### 8.3 `/dashboard`

Greeting: "Good morning, Amara." (Time-aware via `new Date().getHours()` — hardcode morning/afternoon/evening.) Fraunces, 3xl.

Three stat cards in a row:
- **Active clients:** 3
- **Reimbursements pending:** $8,000 (Maya $3,200 + Jordan $4,800)
- **Reimbursed YTD:** $18,650 (include Priya's $3,600)

Two-column split below:
- Left (wider): **This week** list of upcoming appointments with colored left-border by client.
- Right: **Activity** feed.

Bottom: **Clients needing attention** — filtered list showing clients with reimbursement status `ready` or `not-submitted`. Each has a "Prepare package" button that links to their client detail page.

### 8.4 `/clients`

Header: "Clients" title + "Add client" button (opens mock dialog, non-functional).

Filters row: status pills (All, Active, Completed), benefit filter dropdown, sort dropdown.

Table view with columns: Name (with avatar + pronouns), Status, Care type, Benefit (colored pill), Next appointment, Reimbursement status. Rows link to `/clients/[id]`.

### 8.5 `/clients/[clientId]` — Client detail (the second hero page)

Top strip: Avatar + name + pronouns + tags. Right side: "Message" (disabled with tooltip "Use your HIPAA messaging tool"), "Log service" (opens mock dialog), and the big one: **"Generate Carrot package"** (terra-500, only visible for Carrot clients) or **"Generate Maven invoice"** (for Maven clients) — see §9.

Below the strip, a hero card showing pregnancy progress: for Maya, a horizontal bar from week 0 to 40 with a filled blush-200 segment up to week 36 and a small "due May 24" marker. For Jordan (postpartum), show "2 weeks postpartum — baby born Apr 3" with a moss-800 accent. Use the `PregnancyProgress` component.

Tabs below: Overview, Services, Documents, Benefits, Notes.
- **Overview:** Two-column. Left: contact info, care details, package details. Right: next appointment card, last contact info, tags.
- **Services:** Table of all service logs for this client with totals at bottom.
- **Documents:** List of mock contracts + intake forms. Non-functional.
- **Benefits:** The reimbursement state for this client. Show a horizontal stepper: Draft → Ready → Submitted → Reimbursed. Current state highlighted. Button to advance state (for demo purposes: "Mark as submitted," etc.). Lists any generated packages with download buttons.
- **Notes:** The `notes` field in a card. Editable-looking textarea (useState only).

### 8.6 `/appointments`

Simple week view. List grouped by day. Each card: time, client, type, location. Header has "Week of Apr 21, 2026" with left/right arrow buttons (non-functional — just visual).

Right-side aside: "Booking page — holdspace.co/book/amara" with copy button. When clicked, show toast "Link copied."

### 8.7 `/benefits`

Reimbursement tracker across all clients. Header stats:
- Total pending: $8,000
- Total submitted: $0
- Total reimbursed YTD: $18,650

Table with columns: Client, Benefit, Package value, Status pill, Last action, Actions. Status pills are colored by state.

### 8.8 `/invoices`

Mock invoices list. Columns: Invoice #, Client, Amount, Status (Paid / Sent / Draft), Date. "New invoice" button opens a stub dialog.

### 8.9 `/credentials`

Grid of credential cards. Each shows: issuing body (Fraunces), type, number, expiration (with warning color if within 90 days), verified checkmark, and "Accepted by" pills for Carrot/Maven/Progyny.

Upload button at top right ("Add credential") — opens a stub dialog with a file input and provider dropdown. Non-functional, but the dialog should look complete.

### 8.10 `/settings`

Minimal. Profile section with prefilled fields (name, credential initials, practice name, city, booking slug). Save button shows toast. No tabs needed — just one page.

### 8.11 `/book/[slug]` — Public booking page

Separate layout (no sidebar). Cream-100 bg, centered card.
- Top: Avatar, "Amara Okoye, CD(DONA) CPD," "Okoye Birth & Postpartum," Brooklyn NY.
- Short bio (2–3 sentences of fictional warm copy).
- Appointment types: 3 options as selectable cards — "Free 20-min consultation," "Birth package intake (60 min)," "Postpartum support intake (45 min)."
- Calendar with mock available slots (static grid, clicking a slot highlights it).
- Form: name, email, due date, message.
- "Request appointment" button — shows toast "Thanks! Amara will follow up within 24 hours."

---

## 9. THE HERO FLOW: Generate Carrot Package

This is the single most important interaction. Treat it as a feature, not a modal.

### 9.1 Entry point

On `/clients/c2` (Jordan Rivera), the "Generate Carrot package" button in the top strip is **not** visible because Jordan is Maven — use the `/clients/c1` (Maya Chen) path for the demo instead. Also enable it for `/clients/c4` (Priya) even though complete, so we can show reimbursed state.

Actually — adjust mock data so **Maya Chen's reimbursement status is `ready`** for the demo. The "generate" button is prominent on her page. Also show the Maven version on Jordan's page for parity.

### 9.2 Modal (use shadcn Dialog, size lg or custom wider)

**Step 1 — Configure (shows immediately):**
- Title: "Generate Carrot package for Maya Chen" (Fraunces)
- Subtitle: "We'll create a superbill and a Carrot-compatible attestation using your credentials and her service log."
- Form:
  - Date range picker (prefilled Dec 3, 2025 → today). Use two date inputs side by side.
  - Included services: checkbox list of all service logs in range, all checked by default. Shows date, type, hours, amount per line.
  - Credential dropdown: prefilled "DONA Certified Birth Doula #DB-184229."
  - Notes field (optional, empty).
  - Summary strip at bottom: "8 services · 14 hours · $2,100 total."
- Primary button: "Generate package." Secondary: "Cancel."

**Step 2 — Generating (800ms fake loading state):**
- Replace form with a centered animation. Three stages that tick through: "Pulling service log…" → "Verifying credentials…" → "Preparing Carrot attestation…" Each gets a check when done. Use Framer Motion for the checks appearing. Total ~2–3 seconds, feels alive.

**Step 3 — Preview (the money shot):**
- Modal expands wider. Two-pane preview: Superbill on the left, Carrot attestation on the right. Styled to look like actual printed documents on a warm paper background (`bg-cream-50` with subtle inner shadow). Fraunces for document headers.
- **Superbill** contents:
  - Header: "SUPERBILL" in Fraunces, all caps, with date range
  - Provider block: Amara Okoye, CD(DONA) CPD, practice name, address, NPI placeholder, license/cert numbers
  - Client block: Maya Chen, DOB placeholder, address, benefit: Carrot (Spotify)
  - Itemized service table: Date | Code | Description | Hours | Rate | Amount — all 8 Maya rows
  - Totals: Subtotal $2,100, Total Due $2,100
  - Signature line: "Amara Okoye, CD(DONA) CPD — Apr 18, 2026"
- **Attestation** contents:
  - Header: "Doula Care Attestation" — do **not** use Carrot's logo or trade dress. A small note above reads "Carrot-compatible documentation generated by Holdspace."
  - Statement block: "I, Amara Okoye, CD(DONA) CPD, attest that I provided doula services to Maya Chen between Dec 3, 2025 and Apr 18, 2026 totaling 14 hours across 8 sessions…"
  - Credential attestation: certifying body, number, expiration
  - Liability insurance: carrier, policy number, expiration
  - Signature line with date

- Bottom action bar: "Download PDF" (mock — triggers toast "Package downloaded"), "Send to Maya" (mock — toast "Sent to maya.chen@hey.com"), "Mark as submitted" (updates reimbursement status to `submitted` in local state and closes modal), "Back to edit."

### 9.3 Post-generation state

After closing the modal, the client detail page reflects the new state: reimbursement stepper advances, a new entry appears in the Documents tab ("Carrot Package — Apr 18, 2026"), and the activity feed on the dashboard gets a new entry. All of this happens through React context or a shared Zustand-lite store — use a simple React context for the demo session.

### 9.4 Maven variant

Simpler. Just one document — a Maven-compatible invoice. Skip the attestation step. Same three-step flow but less ceremonial. Use for Jordan Rivera's page.

---

## 10. Motion & Micro-interactions

- Page transitions: fade-and-slight-rise on main content (`opacity 0 → 1`, `y 8 → 0`, 250ms). Do NOT animate the sidebar or topbar.
- Carrot modal generation animation: see §9.
- Hover states: slight background lift on clickable rows, button press states.
- Toast notifications via shadcn Sonner, bottom-right, cream background + moss border.
- Avoid parallax, gradient animations, or anything that smells like a landing-page template.

---

## 11. Responsive

Design desktop-first. At `< lg` (1024px), the sidebar collapses to an icon rail. Below `md`, show a hamburger toggle. Booking page and landing page must work on mobile. The main app screens can be marked "desktop-optimized" and display a banner below md breakpoint — this is an investor demo, not a shippable product.

---

## 12. Deployment

- Deploy to Vercel Hobby. `vercel --prod` from the repo.
- Set up custom domain later; for now `holdspace-demo.vercel.app` is fine.
- No env vars required.
- Add `AGENTS.md` at the repo root summarizing this spec for future Claude Code sessions.
- Add a `README.md` with: what this is, how to run, `npm run dev`, and a "What's mocked" section listing every non-functional surface.

---

## 13. Order of Work

Build in this order. Commit after each block.

1. **Scaffold:** `create-next-app`, fonts, globals.css with design tokens, shadcn init, install components.
2. **Mock data + types:** all of §6 and §7. Just the data, no UI yet.
3. **App shell:** sidebar, topbar, layout. Route stubs that just render the route name.
4. **Dashboard:** stat cards, upcoming list, activity feed, attention section.
5. **Clients list + detail:** table, detail tabs, pregnancy progress component.
6. **The hero flow:** Carrot modal end-to-end with the three steps and the document previews. This is where 30% of the total build time should go.
7. **Benefits page:** cross-client tracker.
8. **Credentials, Invoices, Appointments, Settings:** the secondary screens.
9. **Landing page.**
10. **Booking page.**
11. **Polish pass:** loading states, empty states where applicable, toast wiring, responsive audit, typography rhythm.
12. **Deploy.**

---

## 14. Things to Get Right

- **Typography rhythm.** Fraunces needs room to breathe. Don't pack it against other UI tight.
- **Color restraint.** Terra accent should be used maybe 2–3 times per screen max. If everything is accented, nothing is.
- **The superbill and attestation must look like real documents.** Use actual document-layout conventions: left/right-aligned columns, rule lines between sections, signature line with date under it. Look up a reference superbill layout if unsure.
- **No emojis anywhere.** This is a serious product for professional caregivers.
- **No stock photography or illustrations of pregnant bodies.** Avoid the entire genre of maternal-wellness stock imagery. The brand is about the doula's practice, not generic pregnancy vibes.
- **Never display Carrot's or Maven's logos.** Use text references only ("Carrot-compatible," "Maven-compatible"). This is a legal boundary, not a style choice.

---

## 15. Known Deferrals

Mark these explicitly in code comments as `// TODO(post-mvp):` so the next session can find them:

- Real auth
- Drizzle + Neon wiring (the mock data layer is structured to swap in)
- Stripe Connect
- pdf-lib for real PDF generation (replace HTML previews)
- Real messaging boundary (currently the button is disabled with a tooltip)
- HIPAA path B migration plan
- Team/sharing features
- Progyny, Kindbody, and other benefits providers

---

End of plan.
