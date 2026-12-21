# SuccessDesk

Customer-success platform: marketing site, Supabase auth, and a dashboard for accounts, tasks and billing.
Next.js 16 (Webpack build) · React 19 · Tailwind 4 · TypeScript · Supabase.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Supabase setup

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Authentication → URL Configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` as a redirect URL.
3. Copy the project URL, anon key and service-role key into the environment variables below.

## Environment variables

Set these in `.env.local` locally and in the Hostinger dashboard in production. Never commit real values.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (safe in browser, protected by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Server only. Contact form and plan activation |
| `GEMINI_API_KEY` | **secret** | Server only. Powers Sage AI |
| `GEMINI_MODEL` | server | Optional Gemini model id (default `gemini-3-flash-preview`) |
| `NEXT_PUBLIC_STRIPE_LINK_47` / `_57` / `_97` | public | Stripe payment links per plan |

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## Hostinger deployment (Node.js Web App)

Flow: GitHub → Hostinger → custom domain.

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Node.js | 22 |
| Package manager | npm |
| Build command | `npm run build` (runs `next build --webpack`) |
| Start command | `npm run start` |
| Output directory | `.next` |

Steps:
1. Hostinger hPanel → Websites → Add website → Node.js Apps → import from GitHub, select this repository and branch `main`.
2. Apply the settings above and add every environment variable from the table.
3. Deploy, then open the generated URL and check `/`, `/pricing`, `/login`.
4. Custom domain: Domains → connect your domain to the site, enable SSL, then update the Supabase Site URL and redirect URL to match.

The Webpack flag avoids the Turbopack native-binding failure (`GLIBC_2.29 not found`) seen on some Hostinger Linux builds.

## Paid plan activation

Stripe payment links open from the Billing page with the user's id as `client_reference_id`. Returning from checkout does **not** activate a plan. Until a verified Stripe webhook is added, activate paid access manually after confirming payment in Stripe:

```sql
update public.profiles set plan = 'growth' where email = 'customer@example.com';
-- plans: free | growth | scale | enterprise
```

## Status

Built: marketing site (20+ pages), auth, dashboard, schema with RLS, contact API.
Sage AI answers questions about a user's own accounts and tasks via Gemini, with per-plan question limits (lifetime counts, no monthly reset yet) tracked in `profiles.ai_used`.
Not built yet: Stripe webhook, organizations/teams, real integrations.

