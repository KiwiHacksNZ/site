import { ORG } from "../org";

// Everything on the donate page that someone other than a developer might need
// to change lives here: where the money goes, and what each amount buys.

// Where the Donate button sends people: KiwiHacks' Emerge Pay page. Get the
// full link (including ?data=…) from the Emerge app; the short
// pay.emerge.nz/kiwihacks on its own doesn't load the payment form. It has no
// fixed amount, so donors type the amount on Emerge's page.
export const DONATE_URL =
  "https://pay.emerge.nz/kiwihacks?data=mVFvpRQr0jKhMIlcNiNtZC5knA1OHmstxDsghrhEE1snK9wCjWRY4F1La4pBkTjD4hcmBnhfhXQOAl9TmwxTiEsp5m26Y-g0b6YyI7MLXZ00EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7Gew_6OZy8PXY0d3zkilb56";

// Links that open Emerge Pay with the amount already filled in, one per
// preset amount, made in the Emerge app (payment request with a set amount).
// An amount with no link here (e.g. a typed one) uses DONATE_URL, and the
// donor types the amount on Emerge's page instead.
export const DONATE_AMOUNT_URLS = {
  10:
    "https://pay.emerge.nz/kiwihacks?data=VfHggYLqBSAC393fLCSidZX90NXfZAnarNbuAKJUveMuPzqJSa2hPakJhgYJHoRRcZ9ArFbjtR0aIYzYzWdhsM6tdxY4-ji505dZbDvwCNs0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7EPZC_4dZmm6H3DcNeLyN8w0DH2CRMp6UWf1KEhwsUiPP8bAW58bpRSb1kHa7NAPdqew_6OZy8PXY0d3zkilb56",
  25:
    "https://pay.emerge.nz/kiwihacks?data=e9oNMZwoXHcQ2Wy0ee27y3WTXPwtz1H3lVl3elvtXvi4ev8VDXlAQe00yV352htuDjp-k-x7PAh_Rke2w1UAFdjgoz3aWISam3vzoxJE4yA0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7EEjkzqqRQ1S39HZpXn45ba0DH2CRMp6UWf1KEhwsUiPL7MleCaV3Jx05SsrGmeiROew_6OZy8PXY0d3zkilb56",
  50:
    "https://pay.emerge.nz/kiwihacks?data=gaizJwDozCjZQTZBX3eq_hscSLUV91ynOJ8vgLM8-JqAbTG3HF5MLSeksv6wIknEYvB-t-qWMrv7TkY0cThRjavS8I9PU2yfWY202znghig0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7Hn6CdF3v9uIL26zA07ySTQ0DH2CRMp6UWf1KEhwsUiPJINrVSln4MNOgyeP3YCnV6ew_6OZy8PXY0d3zkilb56",
  100:
    "https://pay.emerge.nz/kiwihacks?data=4av3dF7q9tbdYBxmyt2pAGBd4lvHAV_GiVoUY2QzNSZeaWBgSou_ctaCfhaCWJLWzaRmvsHpUN_XpltGFFu6NhOAQ7I2JJBhNsZWgbK1WfU0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7Gvy-6JrOW8AmSa9NZ3FkvcbOhkKTUTbrzkDdlEUZC8dDqjoid2O81C0eXiiwk-s4N39qDTXavXrBG4nOfyr7cx",
  250:
    "https://pay.emerge.nz/kiwihacks?data=MzetsENU0pZhrsMX0rpOcAF0ToPVOun_mUu21RhR6sGcoGea-Fi0jxDt68HQ1uVBOJ2qxzSkgMomjW9n6oZ0xmHEKGHXVOrYv3Z13f5UFwA0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7FyGmxQ_hqcHuQRB1C4WjolbOhkKTUTbrzkDdlEUZC8dMWkaJfKHayKGBjnBaIBcNd39qDTXavXrBG4nOfyr7cx",
};

// Only used by the "type your own" box, which is disabled for now (see
// STRIPE in DonatePage.jsx). With Stripe the limit was MAX_AMOUNT = 10000.
// Emerge Pay's default per-payment limit is $500. Bigger amounts get an
// "email us" note instead of the button. Raise this if Emerge raises ours.
export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 500;

export const PRESET_AMOUNTS = [10, 25, 50, 100, 250];
export const DEFAULT_AMOUNT = 50;

// What a donation turns into on the "what it buys" card. These are BALLPARK figures in NZD.
// Before launch, check each one against our actual budget and update the
// price so the card stays honest. Most expensive first: the card fills
// itself greedily from the top of this list.
export const RECEIPT_ITEMS = [
  {
    price: 250,
    label: "workshop hardware kit",
    detail: "microcontrollers, sensors, jumper wires",
  },
  {
    price: 100,
    label: "prize for the podium",
    detail: "think drawing tablet or Instax camera",
  },
  {
    price: 50,
    label: "student fed for 24 hours",
    detail: "at a hackathon: dinner, 2am snacks, breakfast",
  },
  {
    price: 25,
    label: "KiwiHacks tee",
    detail: "the one in the group photo",
  },
  {
    price: 10,
    label: "lock-in pizza for two",
    detail: "monthly lock-ins run on pizza",
  },
];

// Fills the card from the most expensive item down, and reports whatever's
// left over so small or odd amounts still feel like they count.
export function buildReceipt(amount) {
  let remaining = Math.max(0, Math.floor(amount));
  const lines = [];

  for (const item of RECEIPT_ITEMS) {
    const qty = Math.floor(remaining / item.price);
    if (qty > 0) {
      lines.push({ ...item, qty, subtotal: qty * item.price });
      remaining -= qty * item.price;
    }
  }

  return { lines, leftover: remaining };
}

// An email to the team with the subject already filled in.
export const emailTeam = (subject) =>
  `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}`;

// Where the money actually goes, in words. Keep this in step with the About
// page's "How we're funded" section.
export const SPEND = [
  {
    title: "24-hour hackathons",
    body: "Dinner, snacks, breakfast, mentors, workshops and swag. We've done Auckland, Wellington and Christchurch so far, and we're planning to expand further across the country.",
  },
  {
    title: "Monthly lock-ins",
    body: "Once a month, we open the office of one of our supporters from 10am to 4pm and KiwiHackers come in to work on projects. We buy the pizza.",
  },
  {
    title: "Hardware",
    body: "Microcontrollers, sensors and a lot of jumper wires for our beginner workshops. Plenty of it ends up inside robots and other incredible hardware projects.",
    href: "/showcase",
    linkText: "Check them out here!",
  },
  {
    title: "Website and sign-ups",
    body: "Domains, hosting, and the organiser and attendee tools we use to run all of our events.",
  },
];

// Paste the Fillout sponsor form's link here. While it's empty, the sponsor
// card opens an email to the team instead.
export const SPONSOR_FORM_URL = "";

export const OTHER_WAYS = [
  {
    title: "Sponsor us",
    body: "If you work somewhere that aligns with KiwiHacks' mission, we'd love to talk! Your logo goes in front of hundreds of high schoolers who like making things.",
    href: SPONSOR_FORM_URL || emailTeam("Sponsoring KiwiHacks"),
    linkText: SPONSOR_FORM_URL
      ? "Fill out the sponsor form"
      : "Email us about sponsoring",
  },
  {
    title: "Give us stuff",
    body: "Venues, food, hardware, software, domains. Canva and Potentia already help out this way.",
    href: emailTeam("In-kind support for KiwiHacks"),
    linkText: "Email us about what you've got",
  },
  {
    title: "Mentor for a night",
    body: "If you can code, design or build hardware, come help a team that's stuck at 1am. It's more fun than it sounds.",
    href: emailTeam("Mentoring at KiwiHacks"),
    linkText: "Email us about mentoring",
  },
];

// Any mention of the team email in an answer turns into a link on the page.
export const FAQS = [
  {
    q: "Who am I giving to?",
    a: "KiwiHacks Incorporated, a non-profit incorporated society in New Zealand. All of it goes to running KiwiHacks.",
  },
  {
    q: "How do I pay?",
    a: "By card, on our Emerge Pay page (Emerge is our bank). They handle the payment, so we never see your card details.",
  },
  // STRIPE (disabled): FAQ answers for when donations go through Stripe.
  // {
  //   q: "How do I pay?",
  //   a: "By card, through Stripe. Stripe handles the payment, so your card details never touch our site.",
  // },
  // {
  //   q: "Can I stop a monthly donation?",
  //   a: "Yep, any time. Email team@kiwihacks.org and we'll cancel it. No awkward questions.",
  // },
  {
    q: "Can I claim it on tax?",
    a: "No. Donations to KiwiHacks aren't tax deductible, and you can't claim a donation tax credit for them.",
  },
  {
    q: "Can I give monthly?",
    a: "Not through the site yet, but you can set up an automatic payment from your bank. Email team@kiwihacks.org and we'll send you our account number.",
  },
  {
    q: "Can my company give instead?",
    a: "Yep. For bigger amounts it's usually better to sponsor us, because then we can thank you on the site and at events. Email team@kiwihacks.org and we'll sort it out.",
  },
  {
    q: "Is a small donation worth it?",
    a: "Yep. $10 is pizza for two people at a lock-in.",
  },
];
