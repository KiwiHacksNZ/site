import { useState } from "react";
import {
  DEFAULT_AMOUNT,
  MAX_AMOUNT,
  MAX_MESSAGE,
  MAX_NAME,
  MIN_AMOUNT,
  PRESETS,
  formatDollars,
  toCents,
  validateDonation,
} from "./donation.js";

export default function DonateForm({ enabled, contactEmail }) {
  const [frequency, setFrequency] = useState("once");
  const [preset, setPreset] = useState(DEFAULT_AMOUNT);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showName, setShowName] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const amount = preset ?? custom;
  const cents = toCents(amount);
  const monthly = frequency === "monthly";
  const buttonLabel =
    cents && cents >= MIN_AMOUNT * 100
      ? `Give ${formatDollars(cents)}${monthly ? " a month" : ""}`
      : "Give";

  if (!enabled) {
    return (
      <div className="donate-form donate-form--off">
        <p className="pp-text">
          Online giving is almost ready. Until it is, email{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> and we&apos;ll
          set up a bank transfer with you.
        </p>
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = { frequency, amount, name, email, message, showName, website };
    const check = validateDonation(payload);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.url) {
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      window.location.assign(body.url);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <form className="donate-form" onSubmit={handleSubmit} noValidate>
      <div className="donate-toggle" role="radiogroup" aria-label="How often">
        {[
          ["once", "One-off"],
          ["monthly", "Monthly"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={frequency === value}
            className={frequency === value ? "is-active" : ""}
            onClick={() => setFrequency(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <fieldset className="donate-amounts">
        <legend className="donate-label">Amount (NZD)</legend>
        <div className="donate-presets">
          {PRESETS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={preset === value}
              className={preset === value ? "is-active" : ""}
              onClick={() => {
                setPreset(value);
                setCustom("");
              }}
            >
              ${value}
            </button>
          ))}
          <label
            className={`donate-custom ${preset === null ? "is-active" : ""}`}
          >
            <span aria-hidden="true">$</span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="Other"
              aria-label={`Other amount, between $${MIN_AMOUNT} and $${MAX_AMOUNT.toLocaleString("en-NZ")}`}
              value={custom}
              onFocus={() => setPreset(null)}
              onChange={(e) => {
                setPreset(null);
                setCustom(e.target.value);
              }}
            />
          </label>
        </div>
      </fieldset>

      <div className="donate-fields">
        <label className="donate-field">
          <span className="donate-label">Your name</span>
          <input
            type="text"
            autoComplete="name"
            maxLength={MAX_NAME}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label className="donate-field">
          <span className="donate-label">Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <span className="donate-hint">Your receipt goes here.</span>
        </label>

        <label className="donate-field donate-field--wide">
          <span className="donate-label">
            A message for the team <span className="donate-optional">(optional)</span>
          </span>
          <textarea
            rows={3}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>

        {/* Honeypot: hidden from people, filled in by bots. */}
        <label className="donate-honeypot" aria-hidden="true">
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>

        <label className="donate-check donate-field--wide">
          <input
            type="checkbox"
            checked={showName}
            onChange={(e) => setShowName(e.target.checked)}
          />
          <span>
            Add my name and message to the supporters wall on this page. We
            never show amounts.
          </span>
        </label>
      </div>

      {error && (
        <p className="donate-error" role="alert">
          {error}
        </p>
      )}

      <button className="pp-primary-cta donate-submit" type="submit" disabled={submitting}>
        <b>{submitting ? "Taking you to checkout..." : buttonLabel}</b>
      </button>

      <p className="donate-secure">
        Payments are handled by Stripe. Your card details go straight to them
        and never touch our servers.
        {monthly && " You can cancel a monthly gift at any time."}
      </p>
    </form>
  );
}
