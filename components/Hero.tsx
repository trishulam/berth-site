import CallLink from "./CallLink";
import FilmLink from "./FilmLink";
import { NightWatch } from "./Desk";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <h1>A chartering colleague<br /> inside your email,<br /> WhatsApp and ChatGPT.</h1>
          <p className="intro">Fix matches cargoes to open ships, runs the voyage estimate and drafts the reply. You send every message.</p>
          <div className="cta-row">
            <FilmLink />
            <CallLink />
          </div>
        </div>
        <NightWatch priority />
      </div>
    </header>
  );
}
