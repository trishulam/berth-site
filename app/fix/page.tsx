import type { Metadata } from "next";
import CallLink from "@/components/CallLink";
import FilmLink from "@/components/FilmLink";
import { Channels, Trust } from "@/components/Desk";
import Ledger from "@/components/Ledger";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: { absolute: "Fix by Berth · From first match to final settlement" },
  description: "Follow one dry-bulk voyage with Fix. Match cargoes, price a voyage, redline a charter party and check laytime inside the tools your desk uses.",
};

const SAYS = [
  ["Monday", "Three cargoes fit Anchor Bay."],
  ["Friday", "They wrote five days. We agreed three."],
  ["five weeks later", "She’s on demurrage. $34,531, and the sheet is ready."],
];

export default function FixPage() {
  return (
    <>
      <header className="paper cover">
        <div className="wrap">
          <div>
            <h1>One colleague, from first match to <em>final settlement.</em></h1>
            <p>Fix stays with the ship and remembers what was agreed. You send every message.</p>
            <div className="cta-row">
              <FilmLink />
              <CallLink />
            </div>
          </div>
          <ol className="says">
            {SAYS.map(([when, line]) => (
              <li key={when}><span><em>Fix</em>, {when}</span>{line}</li>
            ))}
          </ol>
        </div>
      </header>
      <main>
        <Ledger />
        <div className="paper">
          <div className="wrap section"><Channels /></div>
        </div>
        <Trust />
        <Faq />
      </main>
    </>
  );
}
