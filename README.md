# Tips by Steph

Booking and shop desk for Tips by Steph, a nail studio. Customers book a visit without an account. Staff sign in to publish times, review reservations, scan loyalty cards, and manage stamps.

## What the shop uses

- **Public booking** — customers pick an open day and time, choose a service, and upload a cashless payment screenshot. No account is required.
- **Services** — Manicure, Gel polish, and Nail extensions.
- **Reservations** — staff approve or decline pending bookings after checking payment proof.
- **Calendar** — staff publish appointment times and capacity.
- **Loyalty** — after a confirmed visit, customers get a stamp card. Ten stamps earn a reward. Staff scan the card QR, add a stamp, undo a recent stamp, or redeem a reward.
- **Staff access** — email and password sign-in. Public registration and Google sign-in are turned off. Staff accounts are created in User Management.

## Tech stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4 and shadcn/ui
- Prisma ORM 7 and PostgreSQL 18
- Docker Compose for local app and database
- Supabase Storage for payment screenshots

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker and Docker Compose

## Setup with Docker

1. Clone the repository and enter the project folder:

```bash
git clone <repository-url>
cd tips-by-steph
```

2. Copy `.env.example` to `.env` and fill in the values. For Docker, keep the database host as `db`.

3. Build and start the app and database:

```bash
docker compose build
docker compose up
```

Docker maps the app to [http://localhost:3008](http://localhost:3008) and PostgreSQL to port `5438`.

4. Seed the database on first run:

```bash
docker compose exec app pnpm prisma db seed
```

5. Open [http://localhost:3008](http://localhost:3008) for booking, or [http://localhost:3008/login](http://localhost:3008/login) for staff.

Stop the stack with:

```bash
docker compose down
```

## Local setup without Docker

1. Install dependencies:

```bash
pnpm install
```

2. Start PostgreSQL and set `DATABASE_URL` in `.env.local`.

3. Apply migrations and seed:

```bash
pnpm prisma migrate dev
pnpm prisma db seed
```

4. Start the dev server:

```bash
pnpm dev
```

## Useful scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm test
pnpm prisma migrate dev
pnpm prisma db seed
pnpm prisma studio
```

## Main routes

| Path | Who uses it |
|------|-------------|
| `/` | Customers booking a visit |
| `/book/[slotId]` | Customer booking form |
| `/status/[ref]` | Booking status |
| `/loyalty/[customerId]` | Customer loyalty card |
| `/login` | Staff sign-in |
| `/admin/reservations` | Review and approve bookings |
| `/admin/calendar` | Publish appointment times |
| `/admin/scan` | Loyalty card scanner |
| `/admin/loyalty` | Loyalty customer list |

## Shop data

- **Customer** — name, phone, email, loyalty points
- **Slot** — date, time, capacity, booked count
- **Reservation** — customer, slot, service, payment proof, status
- **Stamp** — loyalty visit record
- **User / Role / Permission** — staff accounts and access

Payment screenshots stay in a private Supabase bucket. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_PROOF_BUCKET` before testing cashless booking.

## Environment

Use `.env.example` as the template. At minimum you need:

```env
NEXT_PUBLIC_APP_NAME="Tips by Steph"
DATABASE_URL="postgresql://root:secret@db:5432/homestead?schema=public"
NODE_ENV="development"
```

Also set the JWT secrets, password salt, and Supabase storage keys from that file. Do not commit real secrets.

## Troubleshooting

**App is not on port 3000**  
Docker publishes the shop at [http://localhost:3008](http://localhost:3008).

**Database connection failed**  
Confirm the `db` container is healthy and `DATABASE_URL` matches `.env`.

**Prisma Client out of date**

```bash
docker compose exec app pnpm prisma generate
docker compose restart app
```

**Tables missing**

```bash
docker compose exec app pnpm prisma migrate dev
```
