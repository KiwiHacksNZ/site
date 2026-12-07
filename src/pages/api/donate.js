import { validateDonation } from "../../Donate/donation.js";
import {
  createCheckoutSession,
  getStripe,
} from "../../Donate/stripe.server.js";

export const prerender = false;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

// Takes the donate form, checks it, and hands back a Stripe Checkout URL. The
// card details are entered on Stripe's page, never on ours.
export async function POST({ request, url }) {
  const stripe = getStripe();
  if (!stripe) {
    return json(
      { error: "Online donations aren't switched on yet. Email team@kiwihacks.org and we'll help." },
      503,
    );
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Something went wrong. Please try again." }, 400);
  }

  const result = validateDonation(input);
  if (!result.ok) return json({ error: result.error }, 400);

  try {
    const session = await createCheckoutSession(stripe, result.donation, url.origin);
    return json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session failed", error?.type, error?.message);
    return json(
      { error: "We couldn't reach our payment provider. Please try again in a minute." },
      502,
    );
  }
}
