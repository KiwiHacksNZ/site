// The rules for a donation, shared by the page (to check the form) and the
// server (to check it again and talk to Stripe). No imports, so it can be
// tested with plain `node --test`.

// Tags every Stripe payment and subscription made from this page, so the
// supporters wall only ever reads donations that came from here.
export const SOURCE = "kiwihacks.org/partners";

// No real cap: MAX_AMOUNT only catches typos like an extra zero. Our biggest
// single gift so far was $10,000. Stripe itself stops at $999,999.99.
export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 100000;

export const WALL_NAME_MAX = 60;
export const WALL_MESSAGE_MAX = 200;

// Below this many approved supporters the wall stays hidden, so it never
// looks empty.
export const WALL_MIN_ENTRIES = 5;

// A name or message as it will be stored: one line, no control characters,
// no longer than max.
export function cleanText(value, max) {
  if (typeof value !== "string") return "";
  return (
    value
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u001f\u007f]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max)
      .trim()
  );
}

// Checks a donation request from the page. Returns { error } or the
// cleaned-up donation.
export function parseDonation(body) {
  const amount = Number(body?.amount);
  if (!Number.isInteger(amount) || amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    return {
      error: `Pick a whole-dollar amount from $${MIN_AMOUNT} to $${MAX_AMOUNT.toLocaleString("en-NZ")}.`,
    };
  }

  const wall = body?.wall ?? {};
  const anonymous = wall.anonymous === true;
  return {
    amount,
    monthly: body?.monthly === true,
    wall: {
      name: anonymous ? "" : cleanText(wall.name, WALL_NAME_MAX),
      anonymous,
      message: cleanText(wall.message, WALL_MESSAGE_MAX),
      showAmount: wall.showAmount !== false,
    },
  };
}

// What we store on the Stripe payment (or subscription) for the wall.
// Everything starts as "pending": nothing shows until an organiser changes
// wall_status to "approved" in the Stripe dashboard.
export function wallMetadata(wall) {
  return {
    source: SOURCE,
    wall_name: wall.name,
    wall_anonymous: String(wall.anonymous),
    wall_message: wall.message,
    wall_show_amount: String(wall.showAmount),
    wall_status: "pending",
  };
}

// The form body for POST /v1/checkout/sessions.
export function checkoutParams({ amount, monthly, wall }, origin) {
  const params = new URLSearchParams({
    mode: monthly ? "subscription" : "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "nzd",
    "line_items[0][price_data][unit_amount]": String(amount * 100),
    "line_items[0][price_data][product_data][name]": monthly
      ? "Monthly donation to KiwiHacks"
      : "Donation to KiwiHacks",
    "line_items[0][price_data][product_data][description]":
      "Keeps KiwiHacks hackathons, lock-ins and workshops free for students.",
    success_url: `${origin}/partners?thanks=1`,
    cancel_url: `${origin}/partners#give`,
    "metadata[source]": SOURCE,
  });

  // The wall details go on the object an organiser will look at in the
  // dashboard: the payment for one-off gifts, the subscription for monthly.
  const target = monthly ? "subscription_data" : "payment_intent_data";
  for (const [key, value] of Object.entries(wallMetadata(wall))) {
    params.set(`${target}[metadata][${key}]`, value);
  }

  if (monthly) {
    params.set("line_items[0][price_data][recurring][interval]", "month");
  } else {
    // Labels the pay button "Donate" and always creates a customer record so
    // repeat donors show up together in the dashboard.
    params.set("submit_type", "donate");
    params.set("customer_creation", "always");
    params.set("payment_intent_data[description]", "Donation to KiwiHacks");
  }

  return params;
}

// Turns an approved Stripe payment or subscription into a wall entry. Only
// what the donor chose to show leaves the server.
export function toWallEntry(object, monthly) {
  const meta = object?.metadata ?? {};
  const cents = monthly
    ? object?.items?.data?.[0]?.price?.unit_amount
    : (object?.amount_received ?? object?.amount);
  const anonymous = meta.wall_anonymous === "true";
  const name = anonymous ? "" : cleanText(meta.wall_name, WALL_NAME_MAX);
  return {
    name: name || "Anonymous",
    message: cleanText(meta.wall_message, WALL_MESSAGE_MAX),
    amount:
      meta.wall_show_amount === "false" || !Number.isFinite(cents)
        ? null
        : Math.round(cents / 100),
    monthly,
    created: object?.created ?? 0,
  };
}
