import { STRIPE_SECRET_KEY } from "astro:env/server";
import { SOURCE, toWallEntry } from "../../PartnersPage/checkout";

// The supporters wall on /partners. Reads straight from Stripe, so only
// donations that were actually paid can show up, and there's no database to
// keep in sync.
//
// A donation only appears once an organiser approves it: in the Stripe
// dashboard, open the payment (or the subscription, for monthly donors), edit
// its metadata and change wall_status from "pending" to "approved". Change it
// to anything else to take it down again. Stripe's search can take about a
// minute to catch up, and this response is cached for five minutes on top.

export const prerender = false;

const STRIPE = "https://api.stripe.com/v1";
const LIMIT = 100;

// Cached at Vercel's edge so a busy page doesn't hit Stripe's rate limits.
// Approvals show up within five minutes. Failures aren't cached.
function json(body, cache = true) {
  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cache
        ? "public, s-maxage=300, stale-while-revalidate=86400"
        : "no-store",
    },
  });
}

async function search(secretKey, kind, query) {
  const params = new URLSearchParams({ query, limit: String(LIMIT) });
  const res = await fetch(`${STRIPE}/${kind}/search?${params}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      `Stripe ${kind} search failed: ${res.status} ${body?.error?.message ?? ""}`,
    );
  }
  return body?.data ?? [];
}

export async function GET() {
  const secretKey = STRIPE_SECRET_KEY;
  // No Stripe yet: an empty wall, which the page simply doesn't show.
  if (!secretKey) return json({ entries: [] });

  const approved = `metadata['source']:'${SOURCE}' AND metadata['wall_status']:'approved'`;
  try {
    const [payments, subscriptions] = await Promise.all([
      search(
        secretKey,
        "payment_intents",
        `${approved} AND status:'succeeded'`,
      ),
      search(secretKey, "subscriptions", `${approved} AND status:'active'`),
    ]);
    const entries = [
      ...payments.map((p) => toWallEntry(p, false)),
      ...subscriptions.map((s) => toWallEntry(s, true)),
    ].sort((a, b) => b.created - a.created);
    return json({ entries });
  } catch (err) {
    console.error(err);
    return json({ entries: [] }, false);
  }
}
