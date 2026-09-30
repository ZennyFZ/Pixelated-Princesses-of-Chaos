export function AboutSection() {
  return (
    <section
      className="section about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-title">
        <p className="meta-line">Why this exists</p>
        <h2 id="about-title">
          For games that leave a mark - good, bad or gloriously cursed.
        </h2>
      </div>
      <div className="about-copy">
        <p>
          Pixelated Princesses is a Steam curator built around honest
          reactions, memorable art and the kind of games that make a group chat
          stop scrolling.
        </p>
        <ul className="principles">
          <li>
            <span>01</span> Cute chaos, clear opinions.
          </li>
          <li>
            <span>02</span> Screenshots worth stealing for your wallpaper.
          </li>
          <li>
            <span>03</span> No pretending every game is a masterpiece.
          </li>
        </ul>
      </div>
    </section>
  );
}
