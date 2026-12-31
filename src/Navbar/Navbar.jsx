import { useState } from "react";
import "./Navbar.css";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/#nova", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/#community", label: "Community" },
  { href: "/#faq", label: "FAQ" },
  { href: "/showcase", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/partners", label: "Support us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ links = siteLinks }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <button
        className={`hamburger ${isOpen ? "open" : ""}`}
        onClick={toggle}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        type="button"
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} className="nav-link" onClick={close}>{label}</a>
        ))}
        <a
          className="nav-signup"
          href="/discord"
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
        >
          <b>Join the Discord</b>
        </a>
      </div>
    </nav>
  );
}
