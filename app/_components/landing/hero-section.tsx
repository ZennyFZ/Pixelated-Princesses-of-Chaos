import { ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";
import { CURATOR_URL } from "./data";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="meta-line">Steam curator · since 2025</p>
        <h1 id="hero-title">
          Games worth <em>screaming</em> about.
        </h1>
        <p className="hero-deck">
          Honest Steam game reviews from a chaotic little court of gamers with
          questionable taste, excellent screenshots and no patience for boring
          games.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#reviews">
            Read latest reviews <ChevronRight aria-hidden="true" size={17} />
          </a>
          <a
            className="button button-secondary"
            href={CURATOR_URL}
            target="_blank"
            rel="noreferrer"
          >
            Follow our Curator <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <p className="hero-note">
          <Sparkles aria-hidden="true" size={15} />
          Current mood: one more run, then we sleep.
        </p>
      </div>

      <div className="hero-art-frame">
        <picture>
          <source media="(max-width: 720px)" srcSet="/LilithMobile.png" />
          <img
            src="/Lilith.jpg"
            alt="Lilith standing among shattered royal glass"
          />
        </picture>
        <span className="art-caption">the court&apos;s current chaos</span>
      </div>
    </section>
  );
}
