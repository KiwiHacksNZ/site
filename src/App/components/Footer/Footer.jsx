import "./Footer.css";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaDiscord,
} from "react-icons/fa6";
import { ORG } from "../../../org";

export default function Footer() {
  return (
    <footer>
      <div className="footer-signature-container">
        <picture>
          <source srcSet="/assets/signatures-wide.png" media="(min-width: 768px)" />
          <img
            src="/assets/signatures.png"
            width="1584"
            height="396"
            alt="Signatures of the KiwiHacks team"
            className="signatures"
            draggable="false"
          />
        </picture>
      </div>
      <div className="footer-text">
        <p className="footer-text-piece">© 2026 {ORG.legalName}</p>
        <p className="footer-text-piece">
          Built with ❤️ by teens, for teens.
        </p>
        <p className="footer-text-piece footer-legal">
          <a href="/about">
            A New Zealand non-profit incorporated society
          </a>{" "}
          · NZBN {ORG.nzbn} · Society no. {ORG.societyNumber}
        </p>
        <p className="footer-text-piece footer-legal">
          {ORG.address.join(", ")} ·{" "}
          <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
        </p>
        <p className="footer-text-piece">
          <a href="/partners">Partner with or donate to KiwiHacks</a>
        </p>
        <p className="footer-text-piece">
          <a
            href="https://github.com/KiwiHacksNZ/site"
            target="_blank"
            rel="noreferrer"
          >
            View our code on GitHub
          </a>
        </p>
      </div>
      <div className="footer-links">
        <a
          href="../discord"
          target="_blank"
          className="footer-link"
          aria-label="Discord"
        >
          <FaDiscord />
        </a>
        <a
          href="https://www.instagram.com/kiwihacks/"
          target="_blank"
          className="footer-link"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://nz.linkedin.com/company/kiwihacks"
          target="_blank"
          className="footer-link"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/orgs/KiwiHacksNZ"
          target="_blank"
          className="footer-link"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
      </div>
      <div className="footer-important-links">
        <p>Important Links</p>
        <a href="../about">About Us</a>
        <a href="../contact">Contact</a>
        <a href="../code-of-conduct">Code of Conduct</a>
        <a href="../privacy-policy">Privacy Policy</a>
        <a href="../safeguarding">Safeguarding</a>
        <a href="../status">Status</a>
        <a href="/llms.txt" title="Plain-text summary of this site for language models">
          llms.txt
        </a>
      </div>
    </footer>
  );
}
