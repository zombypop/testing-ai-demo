# testing-ai-demo

Next.js (App Router) + Supabase demo: email auth plus a per-user todo list protected by row-level security. Deploys to Vercel.

## Setup

1. **Create a Supabase project** at https://supabase.com/dashboard.
2. **Create the todos table**: open the project's SQL Editor and run
   [`supabase/migrations/20261210000000_create_todos.sql`](supabase/migrations/20261210000000_create_todos.sql)
   (or `supabase db push` if you use the Supabase CLI).
3. **Set env vars**: copy `.env.example` to `.env.local` and fill in values from
   Project Settings → API:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```
4. **Run locally**: `npm install && npm run dev`, then open http://localhost:3000.

## Deploy to Vercel

1. Import this GitHub repo at https://vercel.com/new (framework: Next.js, defaults are fine).
2. Add the two env vars above in the Vercel project settings, or install the
   [Supabase Vercel integration](https://vercel.com/integrations/supabase) to set them automatically.
3. In Supabase → Authentication → URL Configuration, set **Site URL** to your Vercel URL
   and add `https://<your-app>.vercel.app/**` to **Redirect URLs** so sign-up confirmation emails link back correctly.

## Structure

- `app/auth/*` — sign up, login, password reset, email confirm
- `app/protected/` — signed-in area with the todo list
- `app/protected/todos/` — server actions and todo components
- `lib/supabase/` — browser, server and proxy (session refresh) clients
- `supabase/migrations/` — database schema and RLS policies
