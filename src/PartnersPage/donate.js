// Everything on the partners page that someone other than a developer might need
// to change lives here: where the money goes, and what each amount buys.

// Where the "Partner with us" button goes. Paste the Fillout form's link here
// once it exists; until then the button opens an email to the team instead.
export const PARTNER_FORM_URL = "";

// The partnership tiers PDF, if we put one up (e.g. /assets/partnership-tiers.pdf).
// Leave empty to hide the "See the tiers" link.
export const TIERS_URL = "";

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
    href: "#partner",
    linkText: "Partner with us",
  },
  {
    title: "Give in kind",
    body: "Venue space, software, domains, food, hardware. Canva and Potentia already do. Stuff is just as useful as money.",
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
    a: "KiwiHacks Incorporated, a New Zealand non-profit incorporated society. Our constitution says no profits go to members. Every dollar goes to running KiwiHacks.",
  },
  {
    q: "How do I pay?",
    a: "By card, through Stripe. Stripe handles the payment, so your card details never touch our site, and it emails you a receipt.",
  },
  {
    q: "Can I give monthly?",
    a: "Yes. Pick Monthly above the amounts. You can stop any time: email team@kiwihacks.org and we'll cancel it. No awkward questions.",
  },
  {
    q: "Is there a limit?",
    a: "Not really. Give as much as you like by card. For very large gifts, or if you'd rather pay by bank transfer, email team@kiwihacks.org and we'll sort it out with you.",
  },
  {
    q: "Will my name go on the supporters wall?",
    a: "Only if you want it to. You can add a name and a short message, give anonymously, or hide the amount. An organiser checks every entry before it goes up.",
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
