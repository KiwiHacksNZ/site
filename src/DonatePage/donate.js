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

// Where the money actually goes, in words. Keep this in step with the About
// page's "How we're funded" section.
export const SPEND = [
  {
    title: "Free hackathons",
    body: "24 hours to build something with a team, with food, mentors, workshops, and swag included. We've run them in Auckland, Wellington, and Christchurch, and we want to reach more cities.",
  },
  {
    title: "Monthly lock-ins",
    body: "Once a month, KiwiHackers come into the office from 10am to 4pm to work on projects together. There's always pizza.",
  },
  {
    title: "Workshops and hardware",
    body: "Beginner workshops, plus the microcontrollers, sensors, and wires that students turn into robots.",
  },
  {
    title: "Everything behind the scenes",
    body: "Domains, hosting, and the tools that run sign-ups, the showcase, and our community, so KiwiHackers keep building between events.",
  },
];

export const OTHER_WAYS = [
  {
    title: "Sponsor KiwiHacks",
    body: "Companies keep KiwiHacks running. We'll put your logo in front of hundreds of NZ's most curious teenagers and say thank you loudly.",
    href: "/contact",
    linkText: "Talk to us about sponsoring",
  },
  {
    title: "Give in kind",
    body: "Venue space, software, domains, food, hardware. Canva, .xyz, and Potentia already do. Stuff is just as useful as money.",
    href: "mailto:team@kiwihacks.org?subject=In-kind%20support%20for%20KiwiHacks",
    linkText: "Email the team",
  },
  {
    title: "Mentor for a night",
    body: "Know how to code, design, or build hardware? Come help a team get unstuck at 1am. It's more fun than it sounds.",
    href: "/contact",
    linkText: "Offer to mentor",
  },
];

export const FAQS = [
  {
    q: "Who am I actually giving to?",
    a: "KiwiHacks Incorporated, a New Zealand non-profit incorporated society. Our constitution says no profits go to members, and the whole team are unpaid student volunteers. Every dollar goes to running KiwiHacks.",
  },
  {
    q: "How do I pay?",
    a: "By card, on our secure Emerge Pay page (Emerge is our bank). The payment is handled there, so your card details never touch our site.",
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
    q: "Can I give monthly?",
    a: "Not through the site yet. You can set up an automatic payment from your bank to ours, so email team@kiwihacks.org and we'll send you our account details.",
  },
  {
    q: "Can my company give instead?",
    a: "Absolutely, and for bigger amounts sponsorship is usually the better fit: you get thanked properly on the site and at events. Get in touch and we'll sort it out.",
  },
  {
    q: "Is a small donation worth it?",
    a: "Honestly, yes. Ten dollars is pizza for two people at a lock-in. KiwiHacks is built out of lots of small things.",
  },
];
