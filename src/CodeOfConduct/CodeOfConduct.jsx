import "./CodeOfConduct.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../App/components/Footer/Footer";

export default function CodeOfConduct() {
  return (
    <>
      <Navbar />

      <main className="coc-main">
        <section className="coc-card">
          <h1 className="coc-title mono">Code of Conduct</h1>
          <p className="coc-subtitle">
            KiwiHacks is dedicated to providing a safe, inclusive, and
            harassment-free experience for everyone.
          </p>

          <div className="coc-section">
            <h2 className="coc-heading mono">TLDR</h2>
            <ul className="coc-list">
              <li>Treat everyone with respect and kindness</li>
              <li>Be thoughtful in how you communicate</li>
              <li>Do not be destructive or inflammatory</li>
              <li>
                If you encounter an issue, talk to any KiwiHacks organiser, email{" "}
                <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a> or open a ticket on the <a href="/discord">Discord server</a>.
              </li>
            </ul>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Why have a Code of Conduct?</h2>
            <p className="coc-text">
              The KiwiHacks community includes people from many different backgrounds.
              The KiwiHacks Team are committed to providing a friendly, safe,
              and welcoming environment for everyone, regardless of age, disability, gender, nationality,
              race, religion, sexuality, or similar personal characteristic.
            </p>
            <p className="coc-text">
              The first goal of this Code of Conduct is to establish a baseline standard of behaviour so that
              people with different social values and communication styles can communicate effectively,
              productively, and respectfully.
            </p>
            <p className="coc-text">
              The second goal is to provide a mechanism for resolving conflicts in the community when they arise.
            </p>
            <p className="coc-text">
              The third goal is to ensure our community is welcoming to people from different backgrounds.
              Diversity is critical for building a thriving hacker community, and KiwiHacks benefits
              from participants with different perspectives and experiences.
            </p>
            <p className="coc-text">
              A healthy community must still allow for disagreement and debate.
              This Code of Conduct is not intended to silence differing opinions,
              but rather to ensure that discussions remain respectful and constructive.
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Where does the Code of Conduct apply?</h2>
            <p className="coc-text">
              If you participate in KiwiHacks in any way, you are expected to follow this Code of Conduct.
            </p>
            <p className="coc-text">
              Explicit enforcement applies to all KiwiHacks spaces, including:
            </p>
            <ul className="coc-list">
              <li>KiwiHacks hackathons</li>
              <li>The KiwiHacks Discord server and any other KiwiHacks online spaces</li>
              <li>
                KiwiHacks Game Servers, which also follow the separate Game Server Terms of Service at{" "}
                <a href="https://play.kiwihacks.com/code-of-conduct">play.kiwihacks.com/code-of-conduct</a>
              </li>
              <li>KiwiHacks GitHub repositories</li>
              <li>KiwiHacks Hosted In Person and Virtual Events</li>
            </ul>
            <br />
            <p className="coc-text">
              This Code of Conduct also covers how you treat other KiwiHacks participants outside official spaces,
              including in direct messages and on other platforms, when it is connected to KiwiHacks.
              The Conduct Team can act on reports of this behaviour, even if it did not happen in a KiwiHacks space.
            </p>
            <p className="coc-text">
              Organisers, volunteers, mentors, and partners are expected to <strong>model this Code of Conduct at all times.</strong>
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Hacker Values</h2>
            <p className="coc-text">
              These are the values people in the KiwiHacks community should strive toward:
            </p>
            <h3 className="coc-subheading">Be friendly and welcoming</h3>
            <p className="coc-text">
              Be considerate of others. Remember that people have different communication
              styles and that not everyone is using their native language.
            </p>
            <h3 className="coc-subheading">Be patient</h3>
            <p className="coc-text">
              Misunderstandings happen. Take time to clarify rather than assume bad intent.
            </p>
            <h3 className="coc-subheading">Be thoughtful</h3>
            <p className="coc-text">
              Productive communication requires effort. Consider how your words may be interpreted before sending them.
            </p>
            <p className="coc-text">
              Sometimes it is best not to comment at all.
            </p>
            <h3 className="coc-subheading">Be respectful</h3>
            <p className="coc-text">
              Respect differences of opinion and approach disagreements constructively.
              Use people's names and pronouns the way they ask.
            </p>
            <h3 className="coc-subheading">Be charitable</h3>
            <p className="coc-text">
              Assume good faith when interpreting others' ideas. Try to understand perspectives before disagreeing.
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Avoid destructive behaviour</h2>
            <p className="coc-text">
              The following behaviours harm community discussions and should be avoided:
            </p>
            <ul className="coc-list">
              <li><strong>Derailing conversations</strong> - stay on topic. If you want to discuss something else, start a new conversation.</li>
              <li><strong>Unconstructive criticism</strong> - do not only criticise; suggest improvements.</li>
              <li><strong>Snarky or hostile comments</strong> - short, sarcastic, or dismissive remarks that add no value.</li>
              <li><strong>Unnecessarily inflammatory discussions</strong> about sensitive topics.</li>
              <li><strong>Microaggressions</strong> - subtle insults or dismissive remarks directed toward a person or group.</li>
            </ul>
            <br />
            <p className="coc-text">
              People are complex and misunderstandings happen. When conflict occurs:
            </p>
            <ul className="coc-list">
              <li>Try not to take offence where none was intended</li>
              <li>Avoid escalating arguments</li>
              <li>Give people the benefit of the doubt</li>
              <li>Work toward de-escalation and constructive discussion</li>
            </ul>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Unwelcome behaviour</h2>
            <p className="coc-text">
              The following actions are not permitted in KiwiHacks spaces:
            </p>
            <ul className="coc-list">
              <li>Insulting, demeaning, hateful, or threatening remarks, including when presented as a joke</li>
              <li>Discrimination based on age, nationality, race, disability, gender identity or expression, sexuality, religion, or similar personal characteristics</li>
              <li>Bullying or harassment, in person or online</li>
              <li>Unwelcome sexual attention or sexually explicit content</li>
              <li>Sharing someone's personal information, private messages, screenshots, photos or videos without their permission</li>
              <li>Creating or sharing fake, edited or AI-generated images, audio or video of a real person without their permission</li>
              <li>Spam or disruptive advertising without permission from KiwiHacks organisers</li>
              <li>Fraud or misrepresentation related to KiwiHacks resources, funding, or prizes, including submitting work you did not make as your own</li>
              <li>Impersonating KiwiHacks organisers, volunteers, mentors, accounts, services, or other community members</li>
              <li>Continuing a behaviour, or anything similar, after someone has asked you to stop</li>
              <li>Repeatedly or deliberately testing the limits of this Code of Conduct</li>
            </ul>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Moderation & Enforcement</h2>
            <p className="coc-text">
              Speech and actions have consequences. Unacceptable behaviour will not be tolerated.
            </p>
            <p className="coc-text">
              If behaviour violates this Code of Conduct:
            </p>
            <h3 className="coc-subheading">First offence</h3>
            <ul className="coc-list">
              <li>You may receive a warning from organisers or moderators.</li>
              <li>You may be asked to stop the behaviour and apologise if appropriate.</li>
            </ul>
            <h3 className="coc-subheading">Second offence</h3>
            <ul className="coc-list">
              <li>You may be temporarily removed from event spaces or online communities.</li>
            </ul>
            <h3 className="coc-subheading">Third offence</h3>
            <ul className="coc-list">
              <li>You may be removed from the event or community entirely.</li>
            </ul>
            <br />
            <p className="coc-text">
              These guidelines are flexible. KiwiHacks organisers may take any action deemed necessary,
              including immediate removal from an event or platform if the situation warrants it.
            </p>
            <p className="coc-text">
              The KiwiHacks Conduct Team have the final say on all Code of Conduct decisions.
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Appeals</h2>
            <p className="coc-text">
              Code of Conduct decisions are final. The only exception is if you believe we have the wrong person
              or there is new evidence we didn't see. In that case, email{" "}
              <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a> and we will review it.
            </p>
            <p className="coc-text">
              If you have been permanently removed, you can ask for that decision to be looked at again
              after one year, by emailing <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a>.
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Reporting an Issue</h2>
            <p className="coc-text">
              If you encounter a Code of Conduct
              issue, <strong>do not attempt to handle it publicly</strong> or
              escalate it through social media.
            </p>
            <p className="coc-text">
              At an event, talk to any organiser or mentor. Online or after the event:
            </p>
            <p className="coc-text">
              Email: <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a> or open a ticket on <a href="/discord">Discord</a>
            </p>
            <p className="coc-text">
              Reports will be handled confidentially by the KiwiHacks Conduct Team. We aim to respond within 48 hours.
            </p>
            <p className="coc-text">
              Nobody will be punished for making a report in good faith. Retaliating against someone who reports
              is itself a breach of this Code of Conduct.
            </p>
            <p className="coc-text">
              When reviewing a report, the Conduct Team may:
            </p>
            <ul className="coc-list">
              <li>Gather additional context</li>
              <li>Speak with involved parties</li>
              <li>Determine an appropriate response</li>
            </ul>
            <br />
            <p className="coc-text">
              Possible outcomes include:
            </p>
            <ul className="coc-list">
              <li>No action</li>
              <li>A request for apology</li>
              <li>A warning</li>
              <li>Temporary suspension from all or some KiwiHacks spaces</li>
              <li>Permanent removal from KiwiHacks spaces, including future events</li>
            </ul>
            <br />
            <p className="coc-text">
              Our goal is always to resolve conflicts fairly and respectfully.
              Permanent bans and severe measures are used only when necessary.
            </p>
          </div>

          <div className="coc-section">
            <h2 className="coc-heading mono">Acknowledgments</h2>
            <p className="coc-text">
              This Code of Conduct was <strong>adapted from the <a href="https://hackclub.com/conduct/" target="_blank" rel="noopener noreferrer">Hack Club Code of Conduct</a></strong>, which itself
              was <strong>adapted from the <a href="https://golang.org/conduct" target="_blank" rel="noopener noreferrer">Go Code of Conduct</a>.</strong>
            </p>
            <p className="coc-text">
              Many parts of the Go Code of Conduct were adapted from the codes of conduct of the <strong>Django, FreeBSD, and Rust projects</strong>.
            </p>
          </div>

          <div className="coc-cta-row">
            <a className="coc-primary-cta" href="/">
              <b>Back to Home</b>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
