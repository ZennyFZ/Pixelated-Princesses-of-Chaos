import { CURATOR_URL, STEAM_GROUP_URL } from "./data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img className="brand-mark" src="/Logo.jpg" alt="" />
          <div>
            <strong>Pixelated Princesses of Chaos</strong>
            <p>Reviews, screenshots and questionable decisions.</p>
          </div>
        </div>
        <div className="footer-links">
          <a href={CURATOR_URL} target="_blank" rel="noreferrer">
            Curator
          </a>
          <a href={STEAM_GROUP_URL} target="_blank" rel="noreferrer">
            Steam group
          </a>
          <a href="#top">Back to top</a>
        </div>
        <p className="footer-bottom">
          Made with heart, salt and too many tabs.
        </p>
      </div>
    </footer>
  );
}
