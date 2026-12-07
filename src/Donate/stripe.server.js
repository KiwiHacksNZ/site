// Server-only Stripe helpers. Never import this from a React component: it
// reads the secret key.
import Stripe from "stripe";
import { CURRENCY } from "./donation.js";

// Tags every Checkout Session this site creates, so the donor wall only ever
// shows donations even if the Stripe account is used for something else later.
const PURPOSE = "kiwihacks-donation";

// Labels these sessions in the Stripe Dashboard so this checkout flow can be
// tracked on its own. Stripe asks for an 8-letter random suffix; keep it fixed.
const INTEGRATION_ID = "kiwihacks-donate-ubsyvcbw";

let client;

// Returns null when the key is not set, so the page can show a fallback
// instead of failing.
export function getStripe() {
  const key = import.meta.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  client ??= new Stripe(key);
  return client;
}

export function portalUrl() {
  return (
    import.meta.env.STRIPE_PORTAL_URL ?? process.env.STRIPE_PORTAL_URL ?? null
  );
}

export async function createCheckoutSession(stripe, donation, origin) {
  const monthly = donation.frequency === "monthly";
  const metadata = {
    purpose: PURPOSE,
    donor_name: donation.name,
    message: donation.message,
    show_name: donation.showName ? "yes" : "no",
  };
  const description = monthly
    ? "Monthly donation to KiwiHacks"
    : "Donation to KiwiHacks";

  const params = {
    integration_identifier: INTEGRATION_ID,
    mode: monthly ? "subscription" : "payment",
    customer_email: donation.email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CURRENCY,
          unit_amount: donation.cents,
          product_data: {
            name: description,
            description:
              "Keeps KiwiHacks hackathons free for high schoolers across Aotearoa.",
          },
          ...(monthly ? { recurring: { interval: "month" } } : {}),
        },
      },
    ],
    metadata,
    success_url: `${origin}/donate/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/donate#give`,
  };

  if (monthly) {
    params.subscription_data = { description, metadata };
  } else {
    params.submit_type = "donate";
    params.payment_intent_data = {
      description,
      receipt_email: donation.email,
      metadata,
    };
  }

  return stripe.checkout.sessions.create(params);
}

export function isDonationSession(session) {
  return session?.metadata?.purpose === PURPOSE;
}

// A session can be "complete" while the money is still on its way (bank
// debits and other delayed methods). Only count it once it has actually paid.
export function isPaidDonation(session) {
  return (
    isDonationSession(session) &&
    session.status === "complete" &&
    session.payment_status !== "unpaid"
  );
}

// The donor wall: completed donations whose donor ticked "show my name".
// Cached in memory between requests, on top of the CDN cache on the page, so
// a busy page does not hammer the Stripe API.
// No cache in local dev, so a test gift shows up on the next reload.
const WALL_TTL_MS = import.meta.env.DEV ? 0 : 2 * 60 * 1000;
const WALL_SIZE = 60;
let wallCache = { at: 0, donors: [] };

export async function listPublicDonors(stripe) {
  if (Date.now() - wallCache.at < WALL_TTL_MS) return wallCache.donors;

  const donors = [];
  const seen = new Set();
  // Newest first. 300 sessions is plenty to fill the wall for a long time.
  for await (const session of stripe.checkout.sessions.list({
    status: "complete",
    limit: 100,
  })) {
    if (donors.length >= WALL_SIZE || seen.size >= 300) break;
    seen.add(session.id);
    if (!isPaidDonation(session)) continue;
    if (session.metadata.show_name !== "yes") continue;
    donors.push({
      id: session.id,
      name: session.metadata.donor_name,
      message: session.metadata.message || "",
      monthly: session.mode === "subscription",
    });
  }

  wallCache = { at: Date.now(), donors };
  return donors;
}
