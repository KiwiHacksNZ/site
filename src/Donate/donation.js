// Rules for a donation, shared by the form (to guide the donor) and the API
// route (to enforce them). The server never trusts what the browser sends, so
// every check here runs again in /api/donate before Stripe is called.

export const CURRENCY = "nzd";
export const PRESETS = [20, 50, 100, 250];
export const DEFAULT_AMOUNT = 50;

// $5 floor: card-testing bots favour tiny charges, and below this Stripe's fee
// eats most of the gift. $1,000 ceiling: bigger gifts should be a
// conversation (and a bank transfer), not a card payment.
export const MIN_AMOUNT = 5;
export const MAX_AMOUNT = 1000;

export const FREQUENCIES = ["once", "monthly"];

// Stripe metadata values are capped at 500 characters.
export const MAX_NAME = 80;
export const MAX_MESSAGE = 280;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Dollars (number or numeric string, up to 2 decimal places) to integer cents.
// Returns null for anything that is not a clean positive amount.
export function toCents(value) {
  const text = String(value ?? "").trim().replace(/^\$/, "").replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
  return Math.round(Number(text) * 100);
}

export function formatDollars(cents) {
  const dollars = cents / 100;
  return `$${dollars.toLocaleString("en-NZ", {
    minimumFractionDigits: Number.isInteger(dollars) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function clean(value, max) {
  return String(value ?? "")
    // Control characters (newlines, tabs, NULs) become spaces.
    .replace(/\p{Cc}/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

// Returns { ok: true, donation } or { ok: false, error } with an error a donor
// can act on.
export function validateDonation(input = {}) {
  // Honeypot: a field real people never see. Bots fill every input.
  if (clean(input.website, 200)) {
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  const frequency = FREQUENCIES.includes(input.frequency)
    ? input.frequency
    : null;
  if (!frequency) {
    return { ok: false, error: "Choose a one-off or a monthly gift." };
  }

  const cents = toCents(input.amount);
  if (cents === null) {
    return { ok: false, error: "Enter an amount in dollars, like 25." };
  }
  if (cents < MIN_AMOUNT * 100) {
    return { ok: false, error: `The smallest gift we can take online is $${MIN_AMOUNT}.` };
  }
  if (cents > MAX_AMOUNT * 100) {
    return {
      ok: false,
      error: `For gifts over ${formatDollars(MAX_AMOUNT * 100)}, please email team@kiwihacks.org and we'll set up a bank transfer with you.`,
    };
  }

  const name = clean(input.name, MAX_NAME);
  if (!name) {
    return { ok: false, error: "Tell us your name so we can thank you." };
  }

  const email = clean(input.email, 254).toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Enter an email address for your receipt." };
  }

  return {
    ok: true,
    donation: {
      frequency,
      cents,
      name,
      email,
      message: clean(input.message, MAX_MESSAGE),
      showName: input.showName === true || input.showName === "true",
    },
  };
}
