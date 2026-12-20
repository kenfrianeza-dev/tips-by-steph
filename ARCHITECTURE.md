# Reservation System — MVP Architecture & Plan

## Overview

A reservation system for a small business (e.g., salon/spa) with:
- **Public landing page** with calendar showing available slots
- **Guest booking** (no sign-up/sign-in) — customer fills form + uploads cashless payment screenshot
- **Admin portal** to view/approve/decline reservations
- **Digital loyalty card** (QR-based, replaces physical stamp card)
- **Status tracker** per reservation (UUID-based, no auth)

All in **one Next.js app** with role-gated route groups.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Database | Supabase (Postgres) |
| ORM | Prisma |
| Styling | Tailwind CSS (mobile-first) |
| QR Generation | `qrcode.react` (SVG) + `qrcode` (PNG download) |
| QR Scanning | `html5-qrcode` or `@zxing/browser` |
| Auth (admin only) | Existing JWT (`lib/auth.ts`) |
| Hosting | Vercel |

---

## Project Structure

```
app/
├── (public)/
│   ├── layout.tsx
│   ├── page.tsx                    # Landing + calendar (available slots)
│   └── book/
│       └── [slotId]/
│           ├── page.tsx            # Booking form (name, phone, payment proof upload)
│           └── confirmation/
│               └── page.tsx        # Status link + "Download your loyalty card" popup
├── (admin)/
│   ├── layout.tsx                  # Admin auth guard
│   ├── reservations/page.tsx       # List + approve/decline
│   ├── calendar/page.tsx           # Manage availability
│   ├── loyalty/page.tsx            # View all customers, points
│   └── scan/page.tsx               # Camera + QR scanner (mobile/tablet)
├── status/
│   └── [ref]/page.tsx              # Customer-facing status tracker (UUID, no auth)
├── loyalty/
│   └── [customerId]/page.tsx       # Customer-facing loyalty card (stamps UI + QR + download)
└── api/
    ├── book/route.ts               # POST: create reservation (no auth)
    ├── loyalty/[customerId]/
    │   ├── points/route.ts         # GET: current points (for polling)
    │   └── stamp/route.ts          # POST: +1 stamp (admin auth, cooldown)
    └── ...
```

---

## Database Schema (Prisma)

```prisma
model Customer {
  id            String        @id @default(uuid())
  phone         String        @unique
  email         String
  name          String
  loyaltyPoints Int           @default(0)
  createdAt     DateTime      @default(now())
  reservations  Reservation[]
  stamps        Stamp[]
}

model Reservation {
  id          String   @id @default(uuid())
  customerId  String
  customer    Customer @relation(fields: [customerId], references: [id])
  slotId      String
  slot        Slot     @relation(fields: [slotId], references: [id])
  service     String   // Manicure, Gel polish, or Nail extensions
  status      Status   @default(PENDING)
  proofUrl    String   // Supabase object path, not a public URL
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Slot {
  id           String        @id @default(uuid())
  date         DateTime
  time         String
  capacity     Int           @default(1)
  booked       Int           @default(0)
  reservations Reservation[]
}

model Stamp {
  id         String   @id @default(uuid())
  customerId String
  customer   Customer @relation(fields: [customerId], references: [id])
  createdAt  DateTime @default(now())
}

model BookingAttempt {
  id        String   @id @default(uuid())
  ip        String
  createdAt DateTime @default(now())

  @@index([ip, createdAt])
}

model LoginAttempt {
  id        String   @id @default(uuid())
  ip        String
  createdAt DateTime @default(now())

  @@index([ip, createdAt])
}

model AuditLog {
  id         String   @id @default(uuid())
  action     String   // "REDEEM", "APPROVE", "DECLINE"
  customerId String?
  meta       String?  // JSON string for extra context
  createdAt  DateTime @default(now())
}

enum Status {
  PENDING
  APPROVED
  DECLINED
}
```

Reservation events write `action`, `customerId`, and `meta`. The Prisma table already stores admin user audits, so those rows also keep `userId`, `entity`, `entityId`, and `metadata`.

---

## Key Flows

### 1. Booking Flow

```mermaid
flowchart TD
    A[Customer opens landing page] --> B[Views calendar / available slots]
    B --> C[Selects slot]
    C --> D[Fills form: name, phone, email, service]
    D --> E[Uploads cashless payment screenshot]
    E --> F[POST /api/book]
    F --> F1{Rate limit check: max 3/hour per IP}
    F1 -->|Exceeded| F2[Reject: 429 Too Many Requests]
    F1 -->|OK| G{Customer exists by phone?}
    G -->|Yes| H[upsert: reuse Customer UUID]
    G -->|No| I[upsert: create new Customer]
    H --> J[Create Reservation: PENDING]
    I --> J
    J --> K[Redirect to /book/slotId/confirmation]
    K --> L[Shows status link + loyalty card popup]
```

**Anti-abuse built into this flow:**
- **Rate limit** `POST /api/book` per IP, max 3 attempts/hour. Count `BookingAttempt` rows for that IP with `createdAt > now - 1h`. Reject with 429 when the count is already 3 or more, and insert a row on every attempt. No cleanup job in the MVP.
- **Phone validation** — exactly 11 digits, PH mobile format (`09XXXXXXXXX`), before hitting the DB.
- **Email validation** — required, at most 254 characters, checked with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` on the client and again in `POST /api/book`. `inputMode="email"` only switches the mobile keyboard.
- **Name** — required, at most 100 characters.
- **File size/type guard** — PNG or JPEG only, max 4MB (under Vercel's 4.5MB serverless body limit). The form blocks submit above 4MB. The API rejects with 413. The API checks magic bytes (`89 50 4E 47` for PNG, `FF D8 FF` for JPEG), not the MIME type.
- **Duplicate slot check** — if the slot is already full (`booked >= capacity`), reject before creating the record.

### Auth

`POST /login` rate-limits to 5 attempts/hour per IP using `LoginAttempt` rows (same pattern as `BookingAttempt`). Returns 429 when the count is already >= 5. Insert a row on every attempt.

### 2. Admin Review Flow

```mermaid
flowchart TD
    A[Admin opens /admin/reservations] --> B[Sees list of PENDING bookings]
    B --> C[Views details: info + proof screenshot]
    C --> D{Approve or Decline?}
    D -->|Approve| E[Status → APPROVED, slot booked+1]
    D -->|Decline| F[Status → DECLINED]
```

**Edge cases handled here:**
- **Payment proof mismatch** — admin visually verifies the cashless payment screenshot matches the customer's name/phone. No automated check in MVP.
- **Slot already taken by the time admin approves** — wrap the status update + slot increment in a **Prisma transaction** with a conditional check (`slot.booked < slot.capacity`). If it fails, mark as `DECLINED` and return the reason in the response.
- **Payment proof** — private Supabase Storage object. `/admin/reservations` generates a signed URL with a **60 second** expiry when it renders. Do not cache that URL on the client.
- **Audit** — approve and decline each write an `AuditLog` row (`APPROVE` or `DECLINE`).
- **Admin can merge duplicate customers** — if the same person books with two different phone numbers, admin can merge (keep one UUID, update phone, reassign reservations).

### 3. Loyalty Scan Flow

```mermaid
flowchart TD
    A[Customer shows QR at counter] --> B[Admin on /admin/scan, camera live]
    B --> C[Scans QR → extracts Customer UUID from URL]
    C --> C1{UUID valid / exists?}
    C1 -->|No| C2[Show "Customer not found"]
    C1 -->|Yes| D[Shows: name, phone, current stamps, last visit]
    D --> E{Admin taps +1 Stamp}
    E --> F{Cooldown check: < 30s since last stamp?}
    F -->|Yes| G[Reject: 429 "Already stamped recently"]
    F -->|No| H[Transaction: increment points + create Stamp record]
    H --> I[Success animation + haptic]
    I --> J[Reset to scanning state]
    J --> K[Customer's page auto-updates via 15s poll]
```

**Anti-abuse built into this flow:**
- **30-second cooldown** — prevents accidental double-stamps from re-scanning.
- **Explicit confirm button** — the scan alone does nothing; admin must tap "+1 Stamp".
- **Recent scans list** — shows last 5 scans below the camera with an "Undo" option (within 10s).
- **Admin auth required** — `POST /api/loyalty/[id]/stamp` rejects unauthenticated requests.
- **Invalid UUID handling** — if the QR is corrupted or the customer was deleted, show a clear error, not a crash.

### 4. Loyalty Redemption

```mermaid
flowchart TD
    A[Admin scans QR → sees 10/10] --> B[Taps "Redeem"]
    B --> C[Reset loyaltyPoints to 0]
    C --> D[Write AuditLog action REDEEM]
    D --> E[Customer page updates: 0/10]
```

**Edge cases:**
- **Concurrent redeem + stamp** — use a transaction with a `WHERE loyaltyPoints >= 10` guard. If it fails, the stamp is rejected.
- **Customer changes phone** — UUID stays the same; admin just updates the `phone` field. QR remains valid.
- **QR lost** — admin looks the customer up on `/admin/loyalty`. Each row shows the loyalty card URL (`/loyalty/{customerId}`), a copy button, a link that opens the card, and a download button that saves the QR as a PNG the admin can send to the customer.

### 5. Status Tracker

```mermaid
flowchart TD
    A[Customer opens /status/uuid] --> B{Reservation exists?}
    B -->|No| C[404: "Reservation not found"]
    B -->|Yes| D[Show: status, date, time, service]
    D --> E{Optional: phone verification}
    E -->|Match| F[Full details]
    E -->|Mismatch| G["Enter your phone number"]
```

**Anti-abuse:**
- **UUID is the gate** — 128-bit, unguessable. No rate limiting needed on the status page itself.
- **Optional phone check** (second factor) — if you don't want the link to be shareable, require the phone as a query param or small form. The UUID prevents enumeration; the phone prevents sharing.
- **No PII leak** — the status page only shows the customer's own booking details (name, time, status). No other customer data.

---

## Design Decisions & Rationale

| Decision | Reason |
|----------|--------|
| **Single Next.js app** (not two separate deployments) | MVP simplicity: one DB connection, one auth, one deploy. Split later only if needed. |
| **Guest checkout** (no customer sign-up) | Lower friction; phone number is the identity; industry standard (Resy, OpenTable). |
| **UUID as "bearer token"** for status page | 128-bit, unguessable. No auth needed for customer to check status. |
| **Customer UUID** (not raw phone) in loyalty QR | Privacy, stability (phone can change), non-enumerable. |
| **Dedicated `/admin/scan` page** (not QR → customer page) | Preserves admin context, prevents accidental double-stamp, faster workflow. |
| **30s cooldown** on stamp API | Prevents accidental double-stamps. |
| **15s client-side polling** for loyalty page | Simpler than websockets for MVP. `GET /api/loyalty/[customerId]/points` returns `{ points: number }` only. |
| **QR encodes a URL** (not raw data) | Scanner just extracts the UUID from the URL. Simple, works with any QR reader. |
| **`capture="environment"`** on file input | Opens camera directly on mobile for cashless payment screenshot. |
| **HTTPS required** | `getUserMedia` (camera) is blocked on HTTP. Vercel provides HTTPS by default. |
| **Prisma transactions** for slot + status updates | Prevents race conditions (two admins approving same slot simultaneously). |
| **Rate limiting on booking API** | `BookingAttempt` rows in Postgres, max 3 per IP per hour. Works on stateless serverless. |

---

## Supabase + Prisma Notes

- Connect Prisma to Supabase Postgres via connection string.
- Use **session pooler** (port 6543) for the app, **direct connection** (port 5432) for Prisma CLI/migrations.
- Prisma connects as `postgres` superuser → **bypasses RLS**. Enforce authorization in server code (API routes / server actions), not RLS.
- If RLS is needed for the client-facing portal later, use `supabase-js` for user-scoped queries alongside Prisma.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_`. It must not appear in any client bundle.

---

## Mobile Considerations

- Mobile-first Tailwind (design at 375px, scale up)
- `inputMode="tel"` for phone fields
- `capture="environment"` for payment proof upload
- QR on loyalty card ≥ 200×200px on screen
- Admin scan page: full-viewport camera, large buttons (≥ 56px), haptic feedback
- Tablet in a stand is the ideal admin scanning setup at a counter
- No PWA manifest needed for MVP (can add later)

---

## Security

- **CSRF guard:** All mutating admin routes (`POST`, `PUT`, `DELETE` under `/api/loyalty/...` and `/api/reservations/...`) must reject the request if the `X-Requested-With: XMLHttpRequest` header is absent. Implement as a shared helper called at the top of each mutating route handler.
- **Admin session:** Set the session cookie `maxAge` to 8 hours (one work shift). Add a "Sign out" button in the admin shell that clears the cookie and redirects to `/login`.
- **Service role key:** `SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_`. It must not appear in any client bundle.
- **XSS guard:** Never render user-submitted values (`name`, `email`) inside `dangerouslySetInnerHTML` or unescaped HTML attributes. Next.js JSX escaping (`{reservation.name}`) is sufficient.

---

## MVP Scope (What's In / Out)

**In:**
- Landing page with calendar
- Guest booking (form + screenshot upload)
- Admin: view/approve/decline
- Status tracker per reservation
- Digital loyalty card (QR + 10-stamp UI)
- Admin scan page with +1 stamp
- Redemption (reset at 10/10)
- Rate limiting on booking endpoint
- Cooldown on stamp endpoint
- Transactional slot updates
- Mobile-friendly throughout

**Out (future):**
- Customer accounts / sign-in
- SMS / email notifications (Resend, Twilio)
- Real-time updates via websockets
- PWA / native app
- Multiple admin roles / permissions
- Independent client portal deployment
- Analytics dashboard
- Automated payment verification (e.g., payment provider API)

