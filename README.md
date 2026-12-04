# Pineapplelink

A dark creator-first payment-link platform built with the Next.js App Router, TypeScript, Prisma on Cloudflare D1, NextAuth credentials, and dual Square/Stripe checkout adapters. It runs as a single Cloudflare Worker (via OpenNext) and is published with Freebuff Sites.

## What is included
- Creator registration and sign-in
- Creator dashboard and public creator payment pages
- Create fixed-amount or customer-entered-amount payment links
- Stripe Checkout and Square Checkout adapters
- Payment records and webhook endpoints
- Admin dashboard with user/payment overview
- Dark responsive UI

## Important payment and security notes
- This is a production-oriented starter, not a payment-provider approval or compliance certification.
- Live processing is disabled by default. Set `PAYMENTS_LIVE_ENABLED=true` only after your Stripe/Square accounts, platform model, webhook endpoints, and compliance obligations are approved.
- Neither Stripe nor Square offers a legitimate way for a merchant to guarantee that 3-D Secure / issuer authentication will never be requested. The integrations use provider-hosted checkout and leave risk-based authentication decisions to the provider/card issuer.
- Creators receiving funds directly requires an approved marketplace/platform setup. Do not collect creator payouts into one ordinary merchant account and redistribute them without confirming provider approval, KYC/KYB, money-transmission, tax, and marketplace requirements. This starter intentionally creates provider checkout sessions under the platform merchant account only; direct creator settlement needs the provider's approved connected-account / seller onboarding flow.
- Do not deploy with demo secrets. Use strong random secrets, HTTPS, rate limiting, email verification, CSRF protections appropriate to your deployment, and a security review.
- Webhook signatures are verified before recording payment completion.

## Runtime model
- The app is built with `@opennextjs/cloudflare` and deployed as a Worker plus static assets.
- The database is a **Cloudflare D1** binding named `DB` (SQLite). There is no PostgreSQL server, connection string, or pooler in this setup.
- Prisma uses the `@prisma/adapter-d1` driver adapter and an engine-less client (`engineType = "client"`). The client is constructed per request so it can read the Worker's `DB` binding (`src/lib/db.ts`).
- The `prisma-client` generator emits ESM into `src/generated/prisma` with `runtime = "workerd"`, so Prisma loads its query compiler through a `./query_compiler_bg.wasm?module` import that Wrangler bundles as a Worker module. The generated directory is not committed; `prisma generate` recreates it.
- `next.config.ts` excludes the Prisma CLI and Next's unused compiled engines from `outputFileTracingExcludes`; otherwise Next traces those wasm files (and an unrelated OG font) into the server bundle and Wrangler refuses the module set.
- Object storage and the framework cache use R2 bindings (`FILES`, `NEXT_INC_CACHE_R2_BUCKET`) supplied by Sites.

## Local development

Requirements: Node.js 20.9+ (Next.js 16) and npm.

1. `npm install`
2. Copy `.env.example` to `.env` and fill in values. For local development `DATABASE_URL="file:./dev.db"` is only used by the Prisma CLI; the running app talks to the local D1 binding, not to that file.
3. Generate the Prisma client: `npx prisma generate`
4. Start the app: `npm run dev`

`next.config.ts` calls `initOpenNextCloudflareForDev`, so `next dev` serves the same `DB` and `FILES` bindings as the Worker. Local D1 state is stored under `.wrangler/` (SQLite files), so there is no separate database service to install.

### Initialize the local database

The schema bootstrap route creates the D1 tables. It is protected by `DB_INIT_TOKEN` and only bootstraps an empty database: once any application table exists it returns 409 and runs no DDL at all, so it cannot reset, re-create, or otherwise touch an initialized schema:

```bash
curl -X POST http://localhost:3000/api/system/init \
  -H "x-init-token: $DB_INIT_TOKEN"
```

It responds with `{"ok":true,"statements":N}`. Requests without the matching header return 401.

### Production build (local)

`npm run build` runs `prisma generate` and `next build`. `npm start` serves the Next.js Node server, which is useful for checking the app outside the Worker, but it is not how the site is deployed.

## Database schema changes

`prisma/schema.prisma` uses the SQLite provider because it targets D1. D1 is not a Prisma migration target, so deployed schema changes are applied from SQL:

1. Edit `prisma/schema.prisma`.
2. Regenerate the D1 DDL and review it:
   ```bash
   npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > prisma/d1.sql
   ```
3. Copy the statements into `prisma/d1.sql` **and** `src/lib/d1-schema.ts` (the route imports the SQL as a string; the two must match).
4. Bootstrap an **empty** deployed D1 database only:
   ```bash
   curl -X POST https://<your-site>/api/system/init -H "x-init-token: $DB_INIT_TOKEN"
   ```
   The route refuses to run once any application table exists (it responds 409), so an initialized database cannot be bootstrapped again even with the token. For any later change, write the `ALTER TABLE` statements yourself and apply them before deploying code that needs them; drop and re-create the database only if you deliberately want a fresh bootstrap.
5. Commit the schema, `prisma/d1.sql`, and `src/lib/d1-schema.ts` together.

`npx prisma migrate dev --name <name>` still works for the local `prisma/dev.db` file and records history in `prisma/migrations/`, but that history is **not** applied to D1 and should not be treated as the deployed schema. `prisma/dev.db` is gitignored.

## Deploying to Freebuff Sites

1. Push the repository (the site builds from the project root).
2. Add the database and storage bindings to the site environment:
   - `DB` — D1 database
   - `FILES` — R2 bucket
   - `NEXT_INC_CACHE_R2_BUCKET` is provided by Sites automatically.
3. Set the secrets listed below in **Sites → Secrets** (not in a committed file).
4. Build and deploy through Sites; it runs `npm run build` and packages the Worker from `freebuff-sites-build/manifest.json`.
5. Bootstrap the schema of a fresh, empty deployed database (the route returns 409 once the tables exist, so this only works before the schema is created):
   ```bash
   curl -X POST https://pineapplelink-gygt39-preview.freebuff.site/api/system/init \
     -H "x-init-token: $DB_INIT_TOKEN"
   ```
6. Load the site and check `/`, `/login`, `/register`, a creator page, and a payment page.

`freebuff.wrangler.jsonc` is generated by Sites and is regenerated when publishing; treat it as output. The OpenNext config lives in `freebuff.open-next.config.ts`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Prisma CLI only. Use `file:./dev.db` locally; the app itself uses the `DB` binding. |
| `NEXTAUTH_URL` | Base URL of the deployment (e.g. `https://…freebuff.site`). |
| `NEXTAUTH_SECRET` | Session/JWT signing secret. Generate with `openssl rand -hex 32`. |
| `NEXT_PUBLIC_APP_URL` | Public base URL used for links and redirects. |
| `ADMIN_EMAILS` | Comma-separated admin allowlist, compared case-insensitively. |
| `DB_INIT_TOKEN` | Header token for `POST /api/system/init`, which only bootstraps an empty database. Generate a long random value; it is not needed once the schema exists. |
| `TOKEN_ENCRYPTION_KEY` | 32-byte hex key for AES-256-GCM encryption of Square tokens. |
| `PAYMENTS_LIVE_ENABLED` | `false` by default; set `true` only after provider approval. |
| `DEFAULT_PLATFORM_FEE_BPS` | Default platform fee in basis points (500 = 5%). |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe API and webhook signing secrets. |
| `STRIPE_CONNECT_COUNTRY` | Country for Stripe Connect accounts. |
| `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, `SQUARE_ENVIRONMENT` | Square API access. |
| `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_NOTIFICATION_URL` | Square webhook verification and registration URL. |
| `SQUARE_APPLICATION_ID`, `SQUARE_APPLICATION_SECRET` | Square OAuth seller authorization. |

## Admin
Set `ADMIN_EMAILS` to a comma-separated list of trusted email addresses. Admin access is derived server-side from this allowlist: `/admin` redirects non-admins to `/dashboard`, and `/api/admin/fee` returns 403.

## Provider setup
### Stripe
Create a Stripe account and configure:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_APP_URL`

Webhook endpoint: `POST /api/webhooks/stripe`

### Square
Create a Square developer application and configure:
- `SQUARE_ACCESS_TOKEN`
- `SQUARE_LOCATION_ID`
- `SQUARE_ENVIRONMENT` (`sandbox` or `production`)
- `SQUARE_WEBHOOK_SIGNATURE_KEY`
- `SQUARE_WEBHOOK_NOTIFICATION_URL`

Webhook endpoint: `POST /api/webhooks/square`

## Creator payout architecture
Before enabling real creator payouts, implement provider-approved connected seller accounts:
- Stripe Connect Express/Custom (subject to Stripe approval and country/product eligibility), or
- Square's approved seller/partner model where available for your use case.

Each creator must complete provider onboarding and required identity/business verification. Store provider account IDs, never payout credentials. Payment checkout must be created on behalf of the connected seller using the provider's approved APIs and fee model. This project leaves that step as an explicit integration boundary rather than pretending ordinary merchant checkout pays creators directly.

## V2 creator marketplace additions
- Stripe Connect Express onboarding is available at `/dashboard/payouts`.
- Stripe capability status is refreshed from Stripe and `account.updated` webhooks.
- Stripe Checkout uses destination charges to route funds to the connected creator and applies the configured platform fee.
- Admins can change the platform fee at `/admin` (0–10%, stored in `PlatformConfig`).
- Square OAuth seller authorization uses one-time state validation and AES-256-GCM token encryption.
- Square creator checkout intentionally remains disabled until Square partner/marketplace approval and a reviewed seller-payment/application-fee implementation are complete. OAuth authorization alone is not payment-routing approval.

### Additional V2 setup
Set `SQUARE_APPLICATION_ID`, `SQUARE_APPLICATION_SECRET`, and a 32-byte hex `TOKEN_ENCRYPTION_KEY`. Subscribe Stripe webhooks to `account.updated` and `checkout.session.completed`.

Apply the V2 schema changes with the D1 workflow above (edit the schema, regenerate `prisma/d1.sql`, then call `/api/system/init`).

### Stripe Connect caveats
This implementation uses Express connected accounts and destination charges. Confirm charge type, country eligibility, platform liability, disputes/refunds, disclosures, and pricing with Stripe before production.

## Direct creator payment destinations (PayPal, Cash App, Venmo)
Creators can add their PayPal.Me URL, Cash App $Cashtag, and Venmo username in `/dashboard/payouts`. Public payment pages show buttons that hand buyers off to the creator's destination in the relevant app/site. These direct payments happen outside Pineapplelink: they are not automatically verified, recorded as paid, reconciled, or included in Pineapplelink fee collection.

These are destination links/handles, not authenticated account connections or OAuth integrations. Pineapplelink does not receive or store PayPal, Cash App, or Venmo passwords, and should never ask creators to provide them. PayPal marketplace onboarding/payouts require separate PayPal partner approval and an eligible product integration; Cash App and Venmo handles alone do not provide a platform payout API. Use each provider's approved business/merchant products for automated settlement.

## Creator branding and profile management
The creator dashboard includes display name, short tagline, bio, HTTPS avatar URL, and accent-color controls. Public creator profiles and payment pages use the saved accent color and avatar. Image uploads are not included; the avatar field accepts a hosted HTTPS image URL.

The Prisma `User` model includes PayPal.Me, Cash App, Venmo, and branding fields. Apply schema updates through the D1 workflow above.

## V4 supporter experience
- Flexible payment pages offer quick amounts ($1, $3, $5, $10, $25).
- Supporters can choose to appear as anonymous in the creator dashboard.
- An optional email is passed to Stripe as a receipt email for eligible card payments.
- Creators can download a QR PNG for each payment link from their dashboard.
- QR codes are generated in the browser using the `qrcode` package.

Recurring subscriptions, automated email notifications, and refunds are not enabled in this release. They require additional billing lifecycle, consent, notification delivery, and refund authorization/testing before being switched on.
