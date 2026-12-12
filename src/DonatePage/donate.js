// Everything on the donate page that someone other than a developer might need
// to change lives here: where the money goes, and what each amount buys.

// Where the Donate button sends people: KiwiHacks' Emerge Pay page. Get the
// full link (including ?data=…) from the Emerge app; the short
// pay.emerge.nz/kiwihacks on its own doesn't load the payment form. It has no
// fixed amount, so donors type the amount on Emerge's page.
export const DONATE_URL =
  "https://pay.emerge.nz/kiwihacks?data=ivnATKhsEldqGPAHuBEyqFwqMe9y7lJkwZZ5hQjDHW3wz194t5rZO-qt9r56-hofNRzTzhFmw9PaXk8tEKj0muJPXPfIJdtq2i_yHjOxmOE0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7Gew_6OZy8PXY0d3zkilb56";

// Links that open Emerge Pay with the amount already filled in. Make one per
// preset amount in the Emerge app (payment request with a set amount) and
// paste it here. An amount with no link here uses DONATE_URL, and the donor
// types the amount on Emerge's page instead.
export const DONATE_AMOUNT_URLS = {
  50: "https://pay.emerge.nz/kiwihacks?data=3SjT73XNRjI3cExpw5-Pjpb-0cvRVaEFooZ2iJ0VBfAyf5XpOMT03YNo8KUQAmoDHp7_hOi9TixYq1iLMhVRlM_0sU6h99Q4EmIroU4748g0EyUZUH4RPB4sZMgt5J-23SAu9NHpb-H40uNviwIkHcpW3mRbwo1GLitUXczvZrF0qEBUvnW3pjofRe-c2IQgSclm1j97QwdMtFwsJSmcNXLQGEENedDwaekuZZeej7Hn6CdF3v9uIL26zA07ySTQvf5F1s6cQy50N--eKz_MRg",
};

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
