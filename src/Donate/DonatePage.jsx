import "../PrivacyPolicy/PrivacyPolicy.css";
import "./Donate.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../App/components/Footer/Footer";
import DonateForm from "./DonateForm";
import { MAX_AMOUNT, formatDollars } from "./donation.js";
import { ORG } from "../org";

// Same figures as the Nova section on the homepage.
const STATS = [
  { value: "3", label: "cities" },
  { value: "300+", label: "high schoolers" },
  { value: "$0", label: "to take part" },
];

export default function DonatePage({ enabled = false, donors = [], portalUrl = null }) {
  return (
    <>
      <Navbar />

      <main className="pp-main">
        <section className="pp-card donate-card">
          <h1 className="pp-title mono">Back the next generation of Kiwi builders</h1>
          <p className="pp-subtitle">
            KiwiHacks runs free hackathons for high schoolers across Aotearoa,
            organised entirely by volunteer students. Your gift keeps them free.
          </p>

          <dl className="donate-stats">
            {STATS.map(({ value, label }) => (
              <div key={label} className="donate-stat">
                <dt className="mono">{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>

          <div className="pp-section" id="give">
            <h2 className="pp-heading mono">Make a donation</h2>
            <DonateForm enabled={enabled} contactEmail={ORG.email} />
          </div>

          <div className="pp-section">
            <h2 className="pp-heading mono">Where your money goes</h2>
            <p className="pp-text">
              Every KiwiHacks event is free for the students who come. Donations
              pay for what that takes: venues, food and drinks for a 24-hour
              hackathon, swag and prizes, and the gear teams build with. Nobody
              on the team is paid. We&apos;re all high schoolers giving our own
              time.
            </p>
            <p className="pp-text">
              In 2026 that meant <a href="https://nova.kiwihacks.org">KiwiHacks Nova</a>:
              three free hackathons in Wellington, Christchurch and Auckland.
              See what students built on our <a href="/showcase">showcase</a>.
            </p>
          </div>

          <div className="pp-section" id="supporters">
            <h2 className="pp-heading mono">Wall of supporters</h2>
            {donors.length === 0 ? (
              <p className="pp-text">
                No names here yet. Give above and tick &quot;add my name&quot; to
                be the first on the wall.
              </p>
            ) : (
              <>
              <p className="pp-text">
                Thank you to everyone who has given, including the people below.
              </p>
              <ul className="donate-wall">
                {donors.map((donor) => (
                  <li key={donor.id} className="donate-wall-item">
                    <span className="donate-wall-name">
                      {donor.name}
                      {donor.monthly && <span className="donate-badge">monthly</span>}
                    </span>
                    {donor.message && (
                      <span className="donate-wall-message">{donor.message}</span>
                    )}
                  </li>
                ))}
              </ul>
              </>
            )}
          </div>

          <div className="pp-section">
            <h2 className="pp-heading mono">Thinking about a bigger gift?</h2>
            <p className="pp-text">
              For gifts over {formatDollars(MAX_AMOUNT * 100)}, sponsorship, or support in kind like a
              venue or hardware, email{" "}
              <a href={`mailto:${ORG.email}`}>{ORG.email}</a>. We&apos;ll talk you
              through what your support makes possible and can take a bank
              transfer instead of a card.
            </p>
          </div>

          <div className="pp-section">
            <h2 className="pp-heading mono">The fine print</h2>
            <ul className="pp-list">
              <li>
                Donations go to {ORG.legalName}, a not-for-profit incorporated
                society (NZBN {ORG.nzbn}). Read more <a href="/about">about us</a>.
              </li>
              <li>
                Stripe emails you a receipt for every gift. We&apos;re not a
                registered charity yet, so gifts can&apos;t be claimed for the
                donation tax credit.
              </li>
              <li>
                Monthly gifts can be cancelled at any time
                {portalUrl ? (
                  <>
                    {" "}from <a href={portalUrl}>your donor account</a>
                  </>
                ) : (
                  <>
                    {" "}by emailing <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
                  </>
                )}
                .
              </li>
              <li>
                We use your name and email to process your gift and say thank
                you, as set out in our <a href="/privacy-policy">Privacy Policy</a>.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
