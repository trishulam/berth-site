import Link from "next/link";
import CallLink from "./CallLink";
import Trails from "./Trails";
import Mark from "./Mark";
import { EMAIL } from "./links";

export default function Footer() {
  return (
    <footer>
      <div className="close">
        <Trails />
        <div className="wrap">
          <h2>Every voyage, <em>understood.</em></h2>
          <p>Forward one voyage pack to Fix, or book a live walkthrough. No inbox access needed.</p>
          <div className="cta-row">
            <CallLink />
            <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </div>
      <div className="wrap colophon">
        <Link className="brand" href="/" aria-label="Berth"><Mark />Berth</Link>
        <span>© Berth · 2026</span>
      </div>
    </footer>
  );
}
