import { ArrowUpRight } from "lucide-react";
import { CURATOR_URL } from "./data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Pixelated Princesses home">
          <img className="brand-mark" src="/Logo.jpg" alt="" />
          <span className="brand-copy">
            <strong>Pixelated Princesses</strong>
            <span>of Chaos</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#reviews">Reviews</a>
          <a href="#about">About</a>
          <a href="#story">Story</a>
        </nav>

        <a
          className="header-link"
          href={CURATOR_URL}
          target="_blank"
          rel="noreferrer"
        >
          Curator page <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </header>
  );
}
