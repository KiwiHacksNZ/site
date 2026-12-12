import { useEffect, useId, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import "./DonatePage.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../App/components/Footer/Footer";
import SquiggleLink from "../App/components/SquiggleLink";
import { ORG } from "../org";
import {
  DONATE_URL,
  DONATE_AMOUNT_URLS,
  MIN_AMOUNT,
  MAX_AMOUNT,
  PRESET_AMOUNTS,
  DEFAULT_AMOUNT,
  SPEND,
  OTHER_WAYS,
  FAQS,
  buildReceipt,
} from "./donate";

const nzd = (n) => `$${n.toLocaleString("en-NZ")}`;

// For gifts over the Emerge Pay limit: email the team instead.
function emailHref(amount) {
  const subject = encodeURIComponent(`Donating ${nzd(amount)} to KiwiHacks`);
  const body = encodeURIComponent(
    `Kia ora KiwiHacks team,\n\nI'd like to donate ${nzd(amount)} (NZD). How do I pay?\n\nThanks!`,
  );
  return `mailto:${ORG.email}?subject=${subject}&body=${body}`;
}

// The thank-you on the card gets louder as the amount goes up.
function thanksFor(amount) {
  if (amount >= 1000) return "ok wow. the kiwi is crying ♥";
  if (amount >= 250) return "you absolute legend ♥";
  if (amount >= 100) return "THANK YOU!!! ♥";
  if (amount >= 25) return "thank you!! ♥";
  return "thank you! ♥";
}

// How long the picker has to sit still before the receipt reprints, so
// spamming the amount buttons doesn't print a sheet for every click.
const REPRINT_AFTER_MS = 700;

function Receipt({
  amount: liveAmount,
  stamped,
  onReprint,
}) {
  // What's actually printed on the paper. It only catches up with the picker
  // when a new sheet prints, so the old sheet keeps its old numbers while it
  // falls away.
  const [printed, setPrinted] = useState({ amount: liveAmount });
  const { amount } = printed;
  const { lines, leftover } = buildReceipt(amount);

  // "idle" | "printing" | "dropping" | "gone" (fell off, waiting for the
  // clicking to stop before the next sheet prints). printKey remounts the paper so each new
  // sheet gets a fresh print animation; 0 means never printed, so the server
  // HTML shows a plain, still card.
  const [phase, setPhase] = useState("idle");
  const [printKey, setPrintKey] = useState(0);
  const wrapRef = useRef(null);
  const sheetRef = useRef(null);
  // The feed's height follows the current sheet, set explicitly so CSS can
  // ease it. Left as auto until measured, so the server HTML matches.
  const [feedHeight, setFeedHeight] = useState(null);

  // A longer or shorter sheet would otherwise snap the whole page up or down.
  useEffect(() => {
    const el = sheetRef.current;
    if (!el || !("ResizeObserver" in window)) return undefined;
    const ro = new ResizeObserver(() => setFeedHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [printKey]);
  const seen = useRef(false);
  const latest = useRef({ amount: liveAmount });
  const lastChangeAt = useRef(0);
  useEffect(() => {
    latest.current = { amount: liveAmount };
    lastChangeAt.current = Date.now();
  }, [liveAmount]);

  // With reduced motion there are no animations, so no animationend either:
  // sheets just swap in place instead of dropping and printing.
  const still = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isStale = (p) =>
    p.amount !== latest.current.amount;

  const printLatest = () => {
    setPrinted(latest.current);
    onReprint();
    setPrintKey((k) => k + 1);
    setPhase(still() ? "idle" : "printing");
  };

  // Print for the first time when the card scrolls into view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen.current) {
          seen.current = true;
          printLatest();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
    // printLatest only reads refs and setters, so it never goes stale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When the amount or frequency changes, wait until the clicking or typing
  // stops, then drop the old sheet. Every change (and every animation that
  // finishes) restarts the wait, so a burst of clicks prints one sheet at the
  // end. A sheet that's still printing finishes first.
  useEffect(() => {
    const t = setTimeout(() => {
      if (phase === "gone") {
        printLatest();
        return;
      }
      if (!isStale(printed)) return;
      if (!seen.current) {
        setPrinted(latest.current);
        onReprint();
        return;
      }
      if (phase !== "idle") return;
      if (still()) printLatest();
      else setPhase("dropping");
    }, REPRINT_AFTER_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveAmount, phase, printed]);

  const onAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.animationName === "dn-drop") {
      // Still being clicked? Leave the slot empty until it settles.
      const settling = Date.now() - lastChangeAt.current < REPRINT_AFTER_MS;
      if (settling) setPhase("gone");
      else printLatest();
    } else if (e.animationName === "dn-print") {
      // Go idle even if the picker moved on; the effect above drops the
      // sheet once the clicking stops.
      setPhase("idle");
    }
  };

  const today = new Date().toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="dn-receipt-wrap allow-motion" ref={wrapRef}>
      {/* The kiwi sits on the printer and hops each time the card prints. */}
      <img
        key={`kiwi-${printKey}`}
        className="dn-receipt-kiwi"
        src="/assets/kiwihackslogo.png"
        alt=""
        aria-hidden="true"
        width="96"
        height="96"
      />

      <div className="dn-printer" aria-hidden="true" />
      <div
        className="dn-feed"
        style={feedHeight === null ? undefined : { height: feedHeight }}
      >
        <figure
          key={printKey}
          ref={sheetRef}
          className={`dn-receipt${phase === "idle" ? "" : ` is-${phase === "gone" ? "dropping" : phase}`}`}
          aria-label={`What ${nzd(amount)} pays for`}
          onAnimationEnd={onAnimationEnd}
        >
          <div className="dn-receipt-head">
            <p className="dn-receipt-shop">KIWIHACKS INC.</p>
            <p className="dn-receipt-meta">
              {ORG.address[1]}, {ORG.address[2]}
              <br />
              {today} · till 01 · served by: a kiwi
            </p>
          </div>

          <ul className="dn-receipt-lines" aria-live="polite">
            {lines.length === 0 && (
              <li className="dn-receipt-line dn-receipt-empty">
                pick an amount to see what it pays for
              </li>
            )}
            {lines.map((line, i) => (
              <li
                key={line.label}
                className="dn-receipt-line"
                style={{ "--i": i }}
              >
                <span className="dn-receipt-item">
                  {line.qty} × {line.label}
                  <small>{line.detail}</small>
                </span>
                <span className="dn-receipt-dots" aria-hidden="true" />
                <span className="dn-receipt-price">{nzd(line.subtotal)}</span>
              </li>
            ))}
            {leftover > 0 && (
              <li className="dn-receipt-line" style={{ "--i": lines.length }}>
                <span className="dn-receipt-item">+ toward the next pizza</span>
                <span className="dn-receipt-dots" aria-hidden="true" />
                <span className="dn-receipt-price">{nzd(leftover)}</span>
              </li>
            )}
            {amount === 42 && (
              <li
                className="dn-receipt-line dn-receipt-egg"
                style={{ "--i": lines.length + 1 }}
              >
                <span className="dn-receipt-item">
                  1 × answer to life, the universe, and everything
                </span>
                <span className="dn-receipt-dots" aria-hidden="true" />
                <span className="dn-receipt-price">free</span>
              </li>
            )}
          </ul>

          <div className="dn-receipt-total">
            <span>TOTAL (NZD)</span>
            <span>{nzd(amount)}</span>
          </div>
          <div className="dn-receipt-total dn-receipt-sub">
            <span>COST TO STUDENTS</span>
            <span>$0</span>
          </div>

          <p className="dn-receipt-thanks">
            {amount > 0 ? thanksFor(amount) : "…"}
          </p>
          {stamped && (
            <p className="dn-stamp" role="status">
              THANK
              <br />
              YOU
            </p>
          )}
          <div className="dn-receipt-barcode" aria-hidden="true" />
          <p className="dn-receipt-fine">
            Ballpark costs from running KiwiHacks.
            <br />
            Want the real budget? Just ask.
          </p>
        </figure>
      </div>
    </div>
  );
}

// The marker scribble under "free". It draws itself once on load, and again
// when you point at the word. A redraw only starts once the last one has
// finished, so moving the mouse around over the word can't make it flicker.
function ScribbleWord({ children }) {
  const [drawing, setDrawing] = useState("first");

  // The first draw runs straight from the server HTML, often before React is
  // listening, so its animationend can be missed. Clear it on a timer too.
  useEffect(() => {
    const t = setTimeout(
      () => setDrawing((d) => (d === "first" ? null : d)),
      1400,
    );
    return () => clearTimeout(t);
  }, []);

  return (
    <span
      className={`dn-underline allow-motion${drawing ? ` is-drawing-${drawing}` : ""}`}
      onMouseEnter={() => setDrawing((d) => d || "again")}
    >
      {children}
      <svg
        className="dn-scribble"
        viewBox="0 0 200 30"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          pathLength="1"
          d="M4 16 C 48 8, 120 5, 196 10 C 150 12, 96 15, 44 22"
          onAnimationEnd={() => setDrawing(null)}
        />
      </svg>
    </span>
  );
}

function AmountPicker({ amount, setAmount }) {
  const otherId = useId();
  const isPreset = PRESET_AMOUNTS.includes(amount);
  const [otherText, setOtherText] = useState(isPreset ? "" : String(amount));

  return (
    <fieldset className="dn-picker">
      <legend className="mono">How much?</legend>
      <p className="dn-psst allow-motion" aria-hidden="true">
        psst. try $42
      </p>
      <div className="dn-chips">
        {PRESET_AMOUNTS.map((value) => (
          <label key={value} className="dn-chip">
            <input
              type="radio"
              name="amount"
              value={value}
              checked={amount === value && otherText === ""}
              onChange={() => {
                setOtherText("");
                setAmount(value);
              }}
            />
            <span>{nzd(value)}</span>
          </label>
        ))}
      </div>

      <label className="dn-other" htmlFor={otherId}>
        <span className="mono">or type your own</span>
        <span className="dn-other-field">
          <span aria-hidden="true">$</span>
          <input
            id={otherId}
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            placeholder="42"
            value={otherText}
            onChange={(e) => {
              setOtherText(e.target.value);
              const n = Math.floor(Number(e.target.value));
              setAmount(Number.isFinite(n) && n > 0 ? n : 0);
            }}
          />
          <span aria-hidden="true" className="dn-other-unit">
            NZD
          </span>
        </span>
      </label>
    </fieldset>
  );
}

export default function DonatePage() {
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  // The "THANK YOU" stamp stays on its sheet; the next sheet prints clean.
  const [stamped, setStamped] = useState(false);
  const canGive = amount >= MIN_AMOUNT && amount <= MAX_AMOUNT;
  const prefilledUrl = DONATE_AMOUNT_URLS[amount];

  return (
    <>
      <Navbar />

      <main className="dn">
        {/* ---------- Hero ---------- */}
        <section className="dn-hero" aria-labelledby="dn-title">
          <div className="dn-hero-copy">
            <h1 id="dn-title" className="display">
              KiwiHacks will always be <ScribbleWord>free</ScribbleWord>. Help
              us make it bigger.
            </h1>
            <p className="dn-lede">
              Everything KiwiHacks runs is free for students, and it always will
              be: hackathons, monthly lock-ins, workshops, and a community of
              teenagers who build things. Donations let us run more of it, in
              more places, for more people. Every dollar goes to KiwiHacks, and
              the whole team are unpaid high schoolers.
            </p>
            <div className="dn-hero-actions">
              <a className="dn-btn dn-btn-primary" href="#give">
                <b>Chip in</b>
              </a>
              <SquiggleLink href="#where">
                Where the money goes &darr;
              </SquiggleLink>
            </div>
          </div>

          {["b", "c", "d", "e", "f"].map((k) => (
            <img
              key={k}
              className={`dn-star dn-star-${k}`}
              src="/assets/stars.png"
              alt=""
              aria-hidden="true"
            />
          ))}

          <div className="dn-hero-photo">
            <img
              className="dn-star dn-star-a"
              src="/assets/stars.png"
              alt=""
              aria-hidden="true"
            />
            <figure className="dn-polaroid">
              <img
                className="dn-tape dn-tape-a"
                src="/assets/tape.png"
                alt=""
                aria-hidden="true"
              />
              <div className="dn-paper">
                <img
                  src="/assets/gallery/kh26-group.jpg"
                  alt="Around sixty high schoolers in matching black KiwiHacks tees, posing in front of a screen that says Thanks for coming to KiwiHacks"
                  width="1280"
                  height="914"
                />
                <figcaption>
                  KiwiHacks 2026 · everyone here came for free
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* ---------- Give ---------- */}
        <section id="give" className="dn-give" aria-labelledby="dn-give-title">
          <div
            className="dn-tape-seam"
            style={{ backgroundImage: "url(/assets/tape.png)" }}
            aria-hidden="true"
          />
          <img
            className="dn-star dn-star-give"
            src="/assets/stars.png"
            alt=""
            aria-hidden="true"
          />
          <div className="dn-give-inner">
            <div className="dn-give-form">
              <h2 id="dn-give-title" className="mono">
                Pick an amount. See what it buys.
              </h2>
              <p className="dn-give-lede">
                Watch your donation turn into actual stuff: pizza, tees,
                hardware, prizes. Change the amount and the list changes with
                it.
              </p>

              <AmountPicker amount={amount} setAmount={setAmount} />

              {canGive ? (
                <a
                  className="dn-btn dn-btn-primary dn-btn-big"
                  href={prefilledUrl || DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setStamped(true)}
                >
                  <b>Donate {nzd(amount)}</b>
                </a>
              ) : (
                <span
                  className="dn-btn dn-btn-primary dn-btn-big is-disabled"
                  aria-disabled="true"
                >
                  <b>
                    {amount > MAX_AMOUNT
                      ? `Up to ${nzd(MAX_AMOUNT)} here`
                      : "Pick an amount"}
                  </b>
                </span>
              )}
              <p className="dn-give-note" aria-live="polite">
                {amount > MAX_AMOUNT ? (
                  <>
                    For more than {nzd(MAX_AMOUNT)}, email{" "}
                    <a href={emailHref(amount)}>{ORG.email}</a> and we&apos;ll
                    sort it out together.
                  </>
                ) : prefilledUrl ? (
                  <>
                    Opens our secure Emerge Pay page in a new tab, with{" "}
                    {nzd(amount)} filled in. Pay by card there.
                  </>
                ) : (
                  <>
                    Opens our secure Emerge Pay page in a new tab. Pay by card
                    there and enter{" "}
                    <b>{canGive ? nzd(amount) : "your amount"}</b> as the
                    amount.
                  </>
                )}
              </p>
            </div>

            <Receipt
              amount={amount}
              stamped={stamped}
              onReprint={() => setStamped(false)}
            />
          </div>
        </section>

        {/* ---------- Where it goes ---------- */}
        <section
          id="where"
          className="dn-where"
          aria-labelledby="dn-where-title"
        >
          <h2 id="dn-where-title" className="mono">
            Where the money goes
          </h2>
          <p className="dn-section-lede">
            Running a free club for teenage builders around the country adds up.
            Here&apos;s what your donation pays for.
          </p>

          <div className="dn-where-grid">
            <ol className="dn-spend">
              {SPEND.map((item, i) => (
                <li key={item.title}>
                  <span className="dn-spend-num mono" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="dn-photo-stack">
              <figure className="dn-snap dn-snap-1">
                <div className="dn-paper">
                  <img
                    src="/assets/gallery/DSCF7194.jpg"
                    alt="A room full of students at laptops, two of them celebrating with a fist bump"
                    loading="lazy"
                    width="1280"
                    height="853"
                  />
                </div>
              </figure>
              <figure className="dn-snap dn-snap-2">
                <img
                  className="dn-tape dn-tape-b"
                  src="/assets/tape.png"
                  alt=""
                  aria-hidden="true"
                />
                <div className="dn-paper">
                  <img
                    src="/assets/gallery/DSCF3841.jpg"
                    alt="A student playtesting a 3D game their team built, next to a laptop running a visual novel"
                    loading="lazy"
                    width="1280"
                    height="853"
                  />
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* ---------- Quote-ish proof ---------- */}
        <section className="dn-proof" aria-labelledby="dn-proof-title">
          <figure className="dn-proof-photo">
            <img
              src="/assets/gallery/DSCF3771.jpg"
              alt="Four students crowded around one laptop, working through a problem together"
              loading="lazy"
              width="1280"
              height="853"
            />
          </figure>
          <div className="dn-proof-copy">
            <h2 id="dn-proof-title" className="display">
              Lots of KiwiHackers wrote their first line of code at our events.
            </h2>
            <p>
              Some of them had never met their team before that morning. By the
              next afternoon they were demoing a game, a robot you could drive
              with your phone, or a rocket simulator. Donations put kids who had
              never coded in that room, for free.
            </p>
            <SquiggleLink href="/showcase">
              See what they built &rarr;
            </SquiggleLink>
          </div>
        </section>

        {/* ---------- Other ways ---------- */}
        <section className="dn-other-ways" aria-labelledby="dn-ways-title">
          <h2 id="dn-ways-title" className="mono">
            Not a money thing?
          </h2>
          <p className="dn-section-lede">
            That&apos;s completely fine. There are other ways to help.
          </p>
          <ul className="dn-ways">
            {OTHER_WAYS.map((way) => (
              <li key={way.title} className="dn-way">
                <h3>{way.title}</h3>
                <p>{way.body}</p>
                <SquiggleLink href={way.href}>
                  {way.linkText} &rarr;
                </SquiggleLink>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="dn-faq" aria-labelledby="dn-faq-title">
          <div className="dn-faq-intro">
            <h2 id="dn-faq-title" className="mono">
              Good questions
            </h2>
            <p>
              Anything else, email{" "}
              <a href={`mailto:${ORG.email}`}>{ORG.email}</a>. A real organiser
              will answer, usually after school.
            </p>
            <p className="dn-legal">
              {ORG.legalName} · NZBN {ORG.nzbn} · Society no.{" "}
              {ORG.societyNumber}
            </p>
          </div>
          <div className="dn-faq-list allow-motion">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="dn-faq-item" name="dn-faq">
                <summary className="mono">
                  {q}
                  <FaChevronDown
                    className="dn-faq-chevron"
                    aria-hidden="true"
                  />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="dn-close" aria-labelledby="dn-close-title">
          <img
            className="dn-star dn-star-close-a"
            src="/assets/stars.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="dn-star dn-star-close-b"
            src="/assets/stars.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="dn-close-kiwi"
            src="/assets/kiwihackslogo.png"
            alt=""
            aria-hidden="true"
            width="140"
            height="140"
          />
          <h2 id="dn-close-title" className="display">
            Thank you. Seriously.
          </h2>
          <p>
            Every pizza, every tee, every 2am breakthrough at KiwiHacks was paid
            for by someone who decided teenagers building things was worth it.
            We read every donation and we&apos;re grateful for every one. Be one
            of them.
          </p>
          <a className="dn-btn dn-btn-light" href="#give">
            <b>Pick an amount &uarr;</b>
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
