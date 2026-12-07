# KiwiHacks Site

Built with [Astro](https://astro.build) and [Bun](https://bun.sh).

## Development

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build
```

## Content (Sanity)

Showcase projects live in Sanity. Create `.env` with:

```bash
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

Both must be `PUBLIC_`-prefixed — Astro only exposes that prefix to the browser,
which the Studio bundle needs.

Set the same two vars in Vercel. Edit content at `/studio` (locally
`http://localhost:4321/studio`), and add both origins under
Sanity → API → CORS origins with credentials allowed.

## Donations (Stripe)

`/donate` takes one-off and monthly gifts through Stripe Checkout. The form posts
to `/api/donate`, which validates the gift (`src/Donate/donation.js`) and returns
a Stripe-hosted checkout URL, so card details never touch this site. The
supporters wall on `/donate` reads completed Checkout Sessions straight from
Stripe (only donors who ticked "show my name"), so there is no database.

Set these in Vercel (and `.env` locally):

```bash
STRIPE_SECRET_KEY=sk_live_...        # use sk_test_... locally and on previews
STRIPE_PORTAL_URL=https://billing.stripe.com/p/login/...   # optional
```

Without `STRIPE_SECRET_KEY` the page still renders and asks people to email
instead, so it is safe to deploy before Stripe is set up.

One-time Stripe dashboard setup:

1. Settings > Emails: turn on receipts for successful payments and for
   subscription invoices.
2. Settings > Billing > Customer portal: enable it, allow cancelling
   subscriptions, and copy the login link into `STRIPE_PORTAL_URL` so monthly
   donors can cancel themselves.
3. Settings > Public details: set the statement descriptor to `KIWIHACKS`.

Run the donation rules tests with `bun test src/Donate`.
