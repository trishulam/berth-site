import CallLink from "./CallLink";
import FilmLink from "./FilmLink";
import { NightWatch } from "./Desk";
import Mark from "./Mark";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <p className="signature"><Mark />Fix by Berth</p>
          <h1>A chartering colleague<br /> inside your email,<br /> WhatsApp and ChatGPT.</h1>
          <p className="intro">Works with Outlook, Gmail, IMAP, Teams and Claude.<br /> Works where you do. You send every message.</p>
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
