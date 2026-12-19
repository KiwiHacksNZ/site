import "../CodeOfConduct/CodeOfConduct.css";

// Keep the rules in sync with the KiwiHacks Game Servers Code of Conduct document.
export default function GameConduct() {
  return (
    <main className="coc-main">
      <section className="coc-card">
        <h1 className="coc-title mono">Code of Conduct</h1>
        <p className="coc-subtitle">
          The rules for playing on the KiwiHacks Game Servers. Everyone here is a KiwiHacker, so let&apos;s keep it
          friendly, fair and fun.
        </p>

        <div className="coc-section">
          <h2 className="coc-heading mono">TLDR</h2>
          <ul className="coc-list">
            <li>Treat everyone with respect and kindness</li>
            <li>Be thoughtful in how you communicate</li>
            <li>Do not be destructive, grief, or cheat</li>
            <li>
              Report issues to <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a> or open a ticket on the{" "}
              <a href="/discord" target="_blank" rel="noopener noreferrer">KiwiHacks Discord</a>
            </li>
          </ul>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Why have a Code of Conduct?</h2>
          <p className="coc-text">
            The KiwiHacks community includes players from many different backgrounds. Our organizers and contributors
            are committed to providing a friendly, safe, and welcoming environment for everyone, regardless of age,
            disability, gender, nationality, race, religion, sexuality, or similar personal characteristics.
          </p>
          <ul className="coc-list">
            <li><strong>Establish a baseline standard</strong> - help players with different social values and
              communication styles communicate effectively, productively, and respectfully.</li>
            <li><strong>Resolve conflicts</strong> - provide a clear mechanism for addressing issues when they arise.</li>
            <li><strong>Foster diversity</strong> - ensure our servers stay welcoming to varied perspectives and
              experiences, which are critical to building a thriving hacker community.</li>
          </ul>
          <br />
          <p className="coc-text">
            A healthy community still allows for disagreement and debate. This Code of Conduct is not intended to
            silence differing opinions, but to ensure that discussions remain respectful and constructive.
          </p>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Where does this apply?</h2>
          <p className="coc-text">
            If you play on the KiwiHacks Game Servers or participate in other adjacent game server spaces in any way,
            you are expected to follow this Code of Conduct.
          </p>
          <p className="coc-text">
            Organizers, volunteers, mentors, and partners are expected to <strong>model these standards at all
            times.</strong>
          </p>
          <p className="coc-text">
            The <a href="/code-of-conduct">KiwiHacks Code of Conduct</a> applies too, everywhere
            else in KiwiHacks.
          </p>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Core Community Values</h2>
          <h3 className="coc-subheading">Be friendly and welcoming</h3>
          <p className="coc-text">
            Be considerate of others. Remember that people have different communication styles and not everyone is
            using their native language.
          </p>
          <h3 className="coc-subheading">Be patient</h3>
          <p className="coc-text">
            Misunderstandings happen. Take time to clarify rather than assuming bad intent.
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
          </p>
          <h3 className="coc-subheading">Be charitable</h3>
          <p className="coc-text">
            Assume good faith when interpreting others&apos; ideas, and try to understand different perspectives before
            disagreeing.
          </p>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Minecraft Server Rules</h2>
          <p className="coc-text">
            In addition to our standard hacker values, the following rules apply on the server:
          </p>
          <h3 className="coc-subheading">Play fairly</h3>
          <ul className="coc-list">
            <li><strong>No unfair mods or clients</strong> - X-ray texture packs/mods, hacked clients, and other
              modifications that provide an unfair advantage are not permitted (anti-X-ray and detection systems are
              active).</li>
            <li><strong>No exploits</strong> - do not abuse glitches, duplication exploits, or unintended Minecraft
              mechanics. Report exploits to the server team rather than abusing them.</li>
          </ul>
          <h3 className="coc-subheading">Respect the world and other players</h3>
          <ul className="coc-list">
            <li><strong>No griefing or theft</strong> - do not steal from chests/containers or intentionally destroy
              another player&apos;s builds, bases, farms, or shared resources.</li>
            <li><strong>Consent-based PvP</strong> - do not engage in PvP, or intentionally kill other players, without
              the explicit consent of everyone involved.</li>
            <li><strong>Protect server performance</strong> - do not build redstone contraptions, entity cramming
              setups, or chunk-loaders designed to lag, disrupt, or crash the server.</li>
          </ul>
          <h3 className="coc-subheading">Be a good community member</h3>
          <ul className="coc-list">
            <li><strong>Keep it welcoming</strong> - treat other players with kindness and respect. Harassment,
              discrimination, bullying, and inappropriate content are strictly prohibited.</li>
            <li><strong>Keep content appropriate</strong> - ensure all in-game chat, signs, written books, skins,
              usernames, and builds remain appropriate for the community.</li>
            <li><strong>No disruption</strong> - do not spam chat or intentionally provoke other players, and respect
              the decisions of the server moderation team.</li>
          </ul>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Moderation &amp; Enforcement</h2>
          <p className="coc-text">
            Depending on the nature and severity of a violation, moderators may issue:
          </p>
          <ol className="coc-list">
            <li>A formal warning</li>
            <li>A temporary suspension from the server and KiwiHacks spaces</li>
            <li>A permanent ban</li>
          </ol>
          <br />
          <p className="coc-text">
            Moderators will also remove illegitimately obtained items or roll back griefing/damage caused by rule
            violations. Attempting to evade moderation or detection will result in further action, and serious
            violations may result in removal from all other KiwiHacks spaces.
          </p>
          <p className="coc-text">
            <strong>Moderators and staff have final say in conduct, and their decisions are final.</strong>
          </p>
        </div>

        <div className="coc-section">
          <h2 className="coc-heading mono">Reporting an Issue</h2>
          <p className="coc-text">
            If you encounter cheating, griefing, harassment, or any other violation, contact the server moderation team
            privately, open a ticket on the{" "}
            <a href="/discord" target="_blank" rel="noopener noreferrer">KiwiHacks Discord</a>,
            or email <a href="mailto:conduct@kiwihacks.org">conduct@kiwihacks.org</a>.
          </p>
        </div>

        <div className="coc-cta-row">
          <a className="coc-primary-cta" href="/play">
            <b>Back to Home</b>
          </a>
        </div>
      </section>
    </main>
  );
}
