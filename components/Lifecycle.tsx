import Link from "next/link";
import Arrow from "./Arrow";

const STAGES = [
  {
    title: "Reads mail and chosen chats", type: "Match", context: "07:30",
    lead: "3 cargoes fit MV Anchor Bay", detail: "Open Fujairah 14 Jan · 340–800 nm ballast.",
  },
  {
    title: "Prices voyages and redlines CPs", type: "Draft", context: "Inbox",
    lead: "USD 13.75 pmt · $14.8k/d", detail: "17.6d estimate + Excel workbook attached.",
  },
  {
    title: "Checks docs and runs laytime", type: "Alert", context: "B/L & SOF",
    lead: "Discharge port differs from CP", detail: "42.5h on demurrage ($34,531).",
  },
];

export default function Lifecycle() {
  return (
    <section className="paper" id="lifecycle">
      <div className="wrap">
        <div className="folio">
          <span>How it works</span>
          <span>Chartering · Post-fixture ops · Laytime</span>
        </div>
        <div className="lifecycle-head">
          <h2>From first match<br /> to <em>final settlement.</em></h2>
          <div>
            <p>Fix by Berth is one <span style={{ whiteSpace: "nowrap" }}>always-on</span> colleague for the whole commercial voyage.</p>
            <Link className="textlink" href="/fix#circular">Follow a sample voyage <Arrow /></Link>
          </div>
        </div>
        <div className="three stages">
          {STAGES.map(({ title, type, context, lead, detail }, i) => (
            <article key={type}>
              <span className="label">0{i + 1}</span>
              <h3>{title}</h3>
              <div className="slip">
                <div className="bar"><span>{type}</span><span>{context}</span></div>
                <div className="finding"><strong>{lead}</strong><p>{detail}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
