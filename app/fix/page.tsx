import type { Metadata } from "next";
import CallLink from "@/components/CallLink";
import FilmLink from "@/components/FilmLink";
import { Channels, NightWatch, Trust } from "@/components/Desk";
import Ledger from "@/components/Ledger";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: { absolute: "Fix by Berth · From first match to final settlement" },
  description: "Follow one dry-bulk voyage with Fix. Match cargoes, price a voyage, redline a charter party and check laytime inside the tools your desk uses.",
};

const STEPS = [
  ["Match", "Compare cargo orders with open tonnage. Check ballast distance, laycan and gear before you offer."],
  ["Price", "Run the voyage estimate, compare TCE and redline the charter party against agreed terms."],
  ["Draft", "Prepare the offer, counter and clean recap in your email. Review each draft and send it yourself."],
  ["Check", "Check the draft B/L against the CP, read the SOF and calculate laytime and demurrage in Excel."],
];

export default function FixPage() {
  return (
    <>
      <header className="paper cover">
        <div className="wrap">
          <div className="folio">
            <span>Firm <em>Berth</em></span>
            <span>Status <b>Live</b></span>
          </div>
          <div className="index">
            <strong>FIX</strong>
            <div><span className="label">Scope</span>Chartering · Ops · Laytime</div>
            <div><span className="label">Channels</span>Email · WhatsApp · MCP</div>
          </div>
        </div>
        <div className="cover-image">
          <div className="wrap plate">
            <div>
              <h1>Inside your email,<br /> WhatsApp and<br /> ChatGPT.</h1>
              <p>One colleague for chartering, <span style={{ whiteSpace: "nowrap" }}>post-fixture</span> ops and laytime. Works where you do. You send every message.</p>
              <div className="cta-row">
                <FilmLink />
                <CallLink />
              </div>
            </div>
            <NightWatch priority />
          </div>
        </div>
        <div className="wrap">
          <div className="folio caption"><span>berthmaritime.com/fix</span><em>Fix by Berth</em></div>
        </div>
      </header>
      <main>
        <section className="paper">
          <div className="wrap section" id="what">
            <h2>What Fix does</h2>
            <div className="steps">
              {STEPS.map(([title, description], i) => (
                <div key={title}>
                  <span className="label">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <div className="three stats">
              <div><b>24/7</b><p>Watch on incoming orders and positions</p></div>
              <div><b>1</b><p>Colleague from first offer to final account</p></div>
              <div><b>0</b><p>External messages sent without your click</p></div>
            </div>
          </div>
        </section>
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
