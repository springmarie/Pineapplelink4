# Pineapplelink

A dark creator-first payment-link platform starter built with Next.js App Router, TypeScript, Prisma, PostgreSQL, NextAuth credentials, and dual Square/Stripe checkout adapters.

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

## Setup
1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and fill in values.
3. `npm install`
4. `npx prisma migrate dev --name init`
5. `npm run dev`

For deployment, use `npm run build` and `npm start`.

## Admin
Set `ADMIN_EMAILS` to a comma-separated list of trusted email addresses. Admin access is derived server-side from this allowlist.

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

Run `npx prisma migrate dev --name creator_marketplace_v2` after updating the schema. For production databases, use a reviewed migration deployment workflow rather than `migrate dev`.

### Stripe Connect caveats
This implementation uses Express connected accounts and destination charges. Confirm charge type, country eligibility, platform liability, disputes/refunds, disclosures, and pricing with Stripe before production.

## Direct creator payment destinations (PayPal, Cash App, Venmo)
Creators can add their PayPal.Me URL, Cash App $Cashtag, and Venmo username in `/dashboard/payouts`. Public payment pages show buttons that hand buyers off to the creator's destination in the relevant app/site. These direct payments happen outside Pineapplelink: they are not automatically verified, recorded as paid, reconciled, or included in Pineapplelink fee collection.

These are destination links/handles, not authenticated account connections or OAuth integrations. Pineapplelink does not receive or store PayPal, Cash App, or Venmo passwords, and should never ask creators to provide them. PayPal marketplace onboarding/payouts require separate PayPal partner approval and an eligible product integration; Cash App and Venmo handles alone do not provide a platform payout API. Use each provider's approved business/merchant products for automated settlement.

## Creator branding and profile management
The creator dashboard now includes display name, short tagline, bio, HTTPS avatar URL, and accent-color controls. Public creator profiles and payment pages use the saved accent color and avatar. Image uploads are not included; the avatar field accepts a hosted HTTPS image URL.

The Prisma User model includes PayPal.Me, Cash App, Venmo, and branding fields. After pulling these changes, create and apply a migration:
`npx prisma migrate dev --name creator_direct_payments_and_branding`
Then run `npx prisma generate`.

## V4 supporter experience
- Flexible payment pages offer quick amounts ($1, $3, $5, $10, $25).
- Supporters can choose to appear as anonymous in the creator dashboard.
- Optional email is passed to Stripe as a receipt email for eligible card payments.
- Creators can download a QR PNG for each payment link from their dashboard.
- QR codes are generated in the browser using the `qrcode` package.

Recurring subscriptions, automated email notifications, and refunds are not enabled in this release. They require additional billing lifecycle, consent, notification delivery, and refund authorization/testing before being switched on.
