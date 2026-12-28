import { useEffect } from "react";
import "./Games.css";
import SquiggleLink from "../App/components/SquiggleLink";
import { useGameStatus } from "./useGameStatus";

function statusText(result) {
  if (result === undefined) return "Checking…";
  if (result === null) return "Not answering right now. It might be restarting.";
  if (result.online === 0) return "Online. Nobody's on yet.";
  if (!Number.isInteger(result.max)) return `Online. ${result.online} playing.`;
  return `Online. ${result.online} of ${result.max} playing.`;
}

function StatusLine({ result }) {
  const dot = result === undefined ? "" : result ? "up" : "down";
  return (
    <p className="game-status" aria-live="polite">
      <span className={`status-dot ${dot}`.trim()} aria-hidden="true" />
      <span className="status-text">{statusText(result)}</span>
    </p>
  );
}

function GameCard({ game, result }) {
  return (
    <li className="game-card">
      <div className="game-body">
        <h3>{game.name}</h3>
        <p className="mono game-kind">{game.kind}</p>
        <p className="game-summary">{game.summary}</p>
        {game.status && <StatusLine result={result} />}
        <div className="game-actions">
          <SquiggleLink href={`#${game.id}`}>How to join</SquiggleLink>
          {game.secondary && (
            <SquiggleLink href={game.secondary.href}>{game.secondary.label}</SquiggleLink>
          )}
        </div>
      </div>
    </li>
  );
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Turns "play.kiwihacks.com" style addresses in join text into <code>.
function JoinParagraph({ text, game }) {
  const addresses = [...new Set((game.connect ?? []).map((c) => c.value))];
  const action = game.primary?.href?.replace(/^https?:\/\//, "");
  if (action) addresses.push(action);
  const pattern = addresses.length
    ? new RegExp(`(${addresses.map(escapeRegExp).join("|")}(?:/\\w+)?)`)
    : null;
  const parts = pattern ? text.split(pattern) : [text];
  return (
    <p>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        if (part === action) return <a key={i} href={game.primary.href}><code>{part}</code></a>;
        return <code key={i}>{part}</code>;
      })}
    </p>
  );
}

function worldPlayers(result, world) {
  if (!result || !Array.isArray(result.players)) return "";
  const here = result.players.filter((p) => p?.world === world).length;
  return here === 0 ? "nobody here" : `${here} here`;
}

function GameSection({ game, result }) {
  const stats = [];
  if (game.status) stats.push({ value: result ? String(result.online) : "–", label: "playing now" });
  if (game.worlds?.length) {
    stats.push({ value: String(game.worlds.length), label: game.worlds.length === 1 ? "world" : "worlds" });
  }
  if (game.connect?.length) {
    stats.push({ value: String(game.connect.length), label: game.connect.length === 1 ? "way to join" : "ways to join" });
  }

  return (
    <section className="game-section" id={game.id}>
      <h2 className="mono">{game.name}</h2>
      <p className="game-section-lede">{game.summary}</p>

      {stats.length > 0 && (
        <dl className="game-stats">
          {stats.map((s) => (
            <div className="game-stat" key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="game-copy">
        {(game.connect ?? []).map((c) => (
          <p key={c.label}>
            <b>{c.label}: </b>
            <code>{c.value}</code>
            {c.note ? `, ${c.note}` : ""}
          </p>
        ))}
        {(game.join ?? []).map((text) => (
          <JoinParagraph key={text} text={text} game={game} />
        ))}
      </div>

      {game.worlds?.length > 0 && (
        <ul className="game-worlds" aria-label={`${game.name} worlds`}>
          {game.worlds.map((w) => (
            <li key={w.id}>
              {w.map ? <SquiggleLink href={w.map}>{w.name} map →</SquiggleLink> : <b>{w.name}</b>}
              <span className="world-players">{worldPlayers(result, w.id)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="game-section-actions">
        {game.primary && (
          <a className="game-primary" href={game.primary.href}>
            <b>{game.primary.label}</b>
          </a>
        )}
      </div>
    </section>
  );
}

export default function Games({ games = [] }) {
  const statuses = useGameStatus(games);

  // A link straight to #minecraft lands before hydration moves anything; jump again once it's settled.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <section id="games" className="games">
        <h2 className="mono">Our servers</h2>
        <p className="games-lede">
          Everything we&apos;re running right now. More games when people ask for them.
        </p>
        <ul className="game-grid">
          {games.map((game) => (
            <GameCard key={game.id} game={game} result={statuses[game.id]} />
          ))}
        </ul>
      </section>

      <div id="join">
        {games.map((game) => (
          <GameSection key={game.id} game={game} result={statuses[game.id]} />
        ))}
      </div>
    </>
  );
}
