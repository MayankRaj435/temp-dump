# USC · U4 — Boutique Brand Platform

A full-stack Next.js application for **USC U4**, blending Indo-chic heritage (peacock, paisley, magenta & emerald palette) with a cinematic frontend and Supabase backend.

## Features

- **Marketing site** — animated hero, gallery, journal, about (CMS), contact
- **Bookings** — service selection, calendar, auth-gated requests (no payments in v1)
- **Auth** — email/password via Supabase
- **Admin dashboard** — manage gallery, journal, pages, bookings, inquiries

## Tech stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Framer Motion
- Supabase (Postgres, Auth, Storage)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and add your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### 3. Database migrations

In the [Supabase SQL Editor](https://supabase.com/dashboard), run migrations in order:

1. `supabase/migrations/001_usc_u4_schema.sql`
2. `supabase/migrations/002_storage_buckets.sql`

### 4. Auth redirect URL

In Supabase → Authentication → URL Configuration, add:

- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/auth/callback`

### 5. Promote your admin account

1. Run the app and **register** with your email
2. In Supabase SQL Editor, run:

```sql
UPDATE profiles SET role = 'admin' WHERE id = (
  SELECT id FROM auth.users WHERE email = 'your@email.com'
);
```

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  (site)/          # Public marketing pages
  (auth)/          # Login & register
  account/         # User bookings
  admin/           # Admin dashboard
  api/             # Booking availability API
components/        # UI, brand, layout, admin
lib/
  supabase/        # SSR clients
  actions/         # Server Actions
supabase/migrations/
public/brand/      # Logo assets
```

## Deploy

Deploy to [Vercel](https://vercel.com) and set the same environment variables. Run migrations on your production Supabase project before going live.

## Brand assets

Logo source: `public/brand/logo.jpeg` (from your USC U4 brand artwork).
