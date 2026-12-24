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
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Server only. Plan activation and usage counts |
| `GEMINI_API_KEY` | **secret** | Server only. Powers Sage AI |
| `STRIPE_WEBHOOK_SECRET` | **secret** | Server only. Verifies Stripe webhook signatures |
| `NEXT_PUBLIC_SITE_URL` | public | Live address, `https://successdesk.online`. Used in email links and redirects |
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

## Paid plan activation (Stripe webhook)

Stripe payment links open from the Billing page with the user's id as `client_reference_id`. Returning from checkout does **not** activate a plan; only a signed Stripe webhook does.

1. Run `supabase/schema.sql` again (it is idempotent). It adds `stripe_events` and the Stripe columns on `profiles`.
2. Stripe Dashboard → Developers → Webhooks → Add endpoint: `https://YOUR-DOMAIN/api/stripe/webhook`.
3. Select events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.deleted`.
4. Copy the endpoint's signing secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET` in Hostinger and redeploy.
5. On each payment link, set the after-payment redirect to `https://YOUR-DOMAIN/dashboard/billing?checkout=success`.

How it works: the signature is verified (HMAC-SHA256, 5-minute tolerance), then the plan is chosen from the pre-discount amount in USD: `$47` Growth, `$57` Scale, `$97` Enterprise (`lib/stripe.ts`). If you change a price, update `PLAN_BY_AMOUNT`. Events are stored in `stripe_events`, so replays are ignored. When a subscription is cancelled the user returns to the free plan. Unrecognised amounts or unknown users are logged in `stripe_events.note` and nothing is changed.

Limits: if a payment link is one-time rather than a subscription, the plan never expires on its own. A user who upgrades while an older subscription is still active should have the old subscription cancelled in Stripe.

## Status

Built: AI-native marketing site, auth, dashboard, Sage portfolio analysis with task creation, Ask Sage, Stripe webhook.
Plans in the app match Stripe: Free, Starter ($47), Plus ($57), Pro ($97), billed monthly. Sage analysis limits are lifetime totals (no monthly reset yet).
Not built yet: team workspaces, data integrations, CSV import.

## Auth email links

In Supabase set Site URL to `https://successdesk.online` and add `https://successdesk.online/**` to Redirect URLs. Redirect `www` to the apex domain. Configure custom SMTP before launch: the built-in Supabase mailer is rate limited and intended for testing.
