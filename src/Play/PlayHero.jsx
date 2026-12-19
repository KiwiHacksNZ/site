import { useEffect } from "react";
import "../App/components/Hero/Hero.css";
import SquiggleLink from "../App/components/SquiggleLink";

const STARS_IMAGE = "/assets/stars.png";

export default function PlayHero() {
  // Stars grow under the pointer, same as kiwihacks.org.
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.querySelectorAll(".stars").forEach((star) => {
        const rect = star.getBoundingClientRect();
        const over =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        star.classList.toggle("star-hovered", over);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <header id="home" className="play-hero">
      {Array.from({ length: 9 }, (_, i) => (
        <img
          key={i}
          src={STARS_IMAGE}
          alt=""
          className="stars"
          aria-hidden="true"
          draggable="false"
        />
      ))}

      <img
        src="/assets/kiwihackstext.png"
        width="1000"
        height="211"
        alt="Kiwihacks"
        className="kiwihacks-text"
        fetchPriority="high"
        draggable="false"
      />
      <h1 className="mono hero-headline">Game servers for KiwiHackers.</h1>
      <p className="hero-lede">
        Somewhere to hang out between hackathons. We run the servers, you sign
        in with your KiwiHacks Account and play.
      </p>

      <div className="hero-actions">
        <a className="hero-join" href="#games">
          <b>See the servers</b>
        </a>
        <SquiggleLink className="hero-secondary" href="#join">
          How to join &rarr;
        </SquiggleLink>
      </div>

      <p className="mono hero-fineprint">
        Free for anyone with a KiwiHacks Account.
      </p>
    </header>
  );
}
