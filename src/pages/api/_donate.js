// STRIPE (disabled): the Stripe Checkout endpoint, kept for when KiwiHacks sets
// up Stripe. Astro doesn't serve files that start with "_", so this does
// nothing as it is. To turn it on:
//   1. Rename this file to donate.js and uncomment everything below.
//   2. Uncomment the env schema in astro.config.mjs.
//   3. Uncomment the STRIPE blocks in src/DonatePage/ and src/pages/donate.astro.
//   4. Set STRIPE_SECRET_KEY in .env and in Vercel.
//
// import { STRIPE_SECRET_KEY } from "astro:env/server";
// import { MIN_AMOUNT, MAX_AMOUNT } from "../../DonatePage/donate";
//
// // Starts a Stripe Checkout session for a donation and hands back its URL.
// // Doing this on the server (rather than with Payment Links) means any amount
// // works, one-off or monthly, without making a link per amount in Stripe.
// //
// // Needs STRIPE_SECRET_KEY in the environment (Vercel → Settings → Environment
// // Variables). Without it this returns 503 and the page falls back to email.
//
// export const prerender = false;
//
// const STRIPE_API = "https://api.stripe.com/v1/checkout/sessions";
//
// const json = (body, status = 200) =>
//   new Response(JSON.stringify(body), {
//     status,
//     headers: { "Content-Type": "application/json" },
//   });
//
// export async function POST({ request, url }) {
//   const secretKey = STRIPE_SECRET_KEY;
//   if (!secretKey) {
//     return json({ error: "Donations aren't set up yet." }, 503);
//   }
//
//   let body;
//   try {
//     body = await request.json();
//   } catch {
//     return json({ error: "Bad request." }, 400);
//   }
//
//   const amount = Number(body?.amount);
//   const monthly = body?.monthly === true;
//   if (
//     !Number.isInteger(amount) ||
//     amount < MIN_AMOUNT ||
//     amount > MAX_AMOUNT
//   ) {
//     return json(
//       { error: `Pick a whole-dollar amount from $${MIN_AMOUNT} to $${MAX_AMOUNT}.` },
//       400,
//     );
//   }
//
//   const origin = url.origin;
//   const params = new URLSearchParams({
//     mode: monthly ? "subscription" : "payment",
//     "line_items[0][quantity]": "1",
//     "line_items[0][price_data][currency]": "nzd",
//     "line_items[0][price_data][unit_amount]": String(amount * 100),
//     "line_items[0][price_data][product_data][name]": monthly
//       ? "Monthly donation to KiwiHacks"
//       : "Donation to KiwiHacks",
//     "line_items[0][price_data][product_data][description]":
//       "Keeps KiwiHacks hackathons, lock-ins and workshops free for students.",
//     success_url: `${origin}/donate?thanks=1&session_id={CHECKOUT_SESSION_ID}`,
//     cancel_url: `${origin}/donate#give`,
//     "metadata[source]": "kiwihacks.org/donate",
//     "metadata[amount_nzd]": String(amount),
//     "metadata[monthly]": String(monthly),
//   });
//
//   if (monthly) {
//     params.set("line_items[0][price_data][recurring][interval]", "month");
//     params.set("subscription_data[metadata][source]", "kiwihacks.org/donate");
//   } else {
//     // Labels the pay button "Donate" and always creates a customer record so
//     // repeat donors show up together in the dashboard.
//     params.set("submit_type", "donate");
//     params.set("customer_creation", "always");
//     params.set("payment_intent_data[description]", "Donation to KiwiHacks");
//     params.set("payment_intent_data[metadata][source]", "kiwihacks.org/donate");
//   }
//
//   let res;
//   try {
//     res = await fetch(STRIPE_API, {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${secretKey}`,
//         "Content-Type": "application/x-www-form-urlencoded",
//       },
//       body: params,
//     });
//   } catch (err) {
//     console.error("Stripe request failed", err);
//     return json({ error: "Couldn't reach Stripe." }, 502);
//   }
//
//   const session = await res.json().catch(() => null);
//   if (!res.ok || !session?.url) {
//     console.error("Stripe checkout error", res.status, session?.error);
//     return json({ error: "Couldn't start checkout." }, 502);
//   }
//
//   return json({ url: session.url });
// }
