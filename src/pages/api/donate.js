import { STRIPE_SECRET_KEY } from "astro:env/server";
import { checkoutParams, parseDonation } from "../../PartnersPage/checkout";

// Starts a Stripe Checkout session for a donation and hands back its URL.
// Doing this on the server (rather than with Payment Links) means any amount
// works, one-off or monthly, without making a link per amount in Stripe.
//
// Needs STRIPE_SECRET_KEY in the environment (Vercel → Settings → Environment
// Variables). Without it this returns 503 and the page falls back to email.

export const prerender = false;

const STRIPE_API = "https://api.stripe.com/v1/checkout/sessions";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export async function POST({ request, url }) {
  const secretKey = STRIPE_SECRET_KEY;
  if (!secretKey) {
    return json({ error: "Donations aren't set up yet." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  const donation = parseDonation(body);
  if (donation.error) return json({ error: donation.error }, 400);

  let res;
  try {
    res = await fetch(STRIPE_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: checkoutParams(donation, url.origin),
    });
  } catch (err) {
    console.error("Stripe request failed", err);
    return json({ error: "Couldn't reach Stripe." }, 502);
  }

  const session = await res.json().catch(() => null);
  if (!res.ok || !session?.url) {
    console.error("Stripe checkout error", res.status, session?.error);
    return json({ error: "Couldn't start checkout." }, 502);
  }

  return json({ url: session.url });
}
