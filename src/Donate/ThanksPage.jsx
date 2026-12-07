import "../PrivacyPolicy/PrivacyPolicy.css";
import "./Donate.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../App/components/Footer/Footer";

// firstName and monthly come from the completed Stripe session. Both are
// optional: if the session cannot be read, the page still says thank you.
export default function ThanksPage({ firstName = "", amount = "", monthly = false }) {
  return (
    <>
      <Navbar />

      <main className="pp-main">
        <section className="pp-card donate-card">
          <h1 className="pp-title mono">
            Thank you{firstName ? `, ${firstName}` : ""}!
          </h1>
          <p className="pp-subtitle">
            {amount
              ? `Your ${monthly ? "monthly " : ""}gift of ${amount} has gone through.`
              : "Your gift has gone through."}{" "}
            It helps keep KiwiHacks free for every high schooler who wants to
            build something.
          </p>

          <div className="pp-section">
            <h2 className="pp-heading mono">What happens now</h2>
            <ul className="pp-list">
              <li>Stripe is emailing your receipt now.</li>
              {monthly && <li>Your next gift goes through on the same date next month.</li>}
              <li>
                Want to see what you&apos;re backing? Browse the projects on our{" "}
                <a href="/showcase">showcase</a> or say hi in our{" "}
                <a href="/discord">Discord</a>.
              </li>
            </ul>
          </div>

          <div className="pp-cta-row">
            <a className="pp-primary-cta" href="/">
              <b>Back to Home</b>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
