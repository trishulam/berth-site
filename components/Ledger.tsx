import Mark from "./Mark";

function Attachment({ name }: { name: "Estimate" | "Laytime" }) {
  return (
    <div className="slip-foot">
      <svg width="15" height="18" viewBox="0 0 15 18" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M1 1h8l5 5v11H1zM9 1v5h5M4 9h7M4 12h7M7 9v6" />
      </svg>
      Cramond-Island-{name}.xlsx
    </div>
  );
}

const MOMENTS = [
  {
    date: "04 Jan", stage: "Match", channel: "Email + WhatsApp",
    event: "An order lands for 50k steam coal, Taboneo to Krishnapatnam, laycan 20–25 Jan.",
    action: "Fix matches MV Cramond Island from last week’s position list.",
    title: "Draft · Inbox",
    slip: (
      <>
        <div className="recipient">To <strong>Owners’ brokers</strong><button disabled>Send · You</button></div>
        <p className="enquiry">
          Please offer MV Cramond Island.<br />
          50k steam coal, Taboneo / Krishnapatnam.<br />
          Can she make 20–25 Jan?
        </p>
      </>
    ),
  },
  {
    date: "07 Jan", stage: "Price & Counter", channel: "Voyage estimate",
    event: "Owners indicate $14.50 pmt.",
    action: "Fix runs sea distances, compares your last three fixtures ($13.40 to $14.10) and drafts a $13.75 counter.",
    title: "TCE workbook",
    slip: (
      <>
        <dl className="estimate">
          <div><dt>Freight</dt><dd>USD 13.75 pmt</dd></div>
          <div><dt>Duration</dt><dd>17.6d</dd></div>
          <div><dt>TCE</dt><dd>$14,800/d</dd></div>
          <div><dt>Status</dt><dd>Draft ready</dd></div>
        </dl>
        <Attachment name="Estimate" />
      </>
    ),
  },
  {
    date: "24 Jan", stage: "Pre-Release Check", channel: "Ops audit",
    event: "The agents send the draft bill of lading.",
    action: "Fix checks every field against the agreed charter party before release.",
    title: "B/L check · Flagged",
    slip: (
      <>
        <dl className="comparison">
          <div><dt>Charter party</dt><dd>Krishnapatnam</dd></div>
          <div><dt>Draft B/L</dt><dd>Kakinada <span>Mismatch</span></dd></div>
        </dl>
        <p className="slip-foot">Correction drafted for agent</p>
      </>
    ),
  },
  {
    date: "10 Feb", stage: "Settlement", channel: "Laytime & Demurrage",
    event: "Discharge finishes at Krishnapatnam.",
    action: "Fix reads the Statement of Facts and compares time used with laytime allowed.",
    title: "Laytime sheet",
    slip: (
      <>
        <div className="laytime">
          <div className="duration"><span>Allowed 116.0h</span><span>Overtime 42.5h</span></div>
          <div className="account"><strong>$34,531 demurrage</strong>42.5h at $19,500/d</div>
        </div>
        <Attachment name="Laytime" />
      </>
    ),
  },
];

export default function Ledger() {
  return (
    <section className="section wrap" id="circular" aria-labelledby="voyage">
      <div className="ledger-head">
        <h2 id="voyage">One voyage, <em>four moments.</em></h2>
        <p>Sample voyage · MV Cramond Island</p>
      </div>
      <ol className="ledger">
        {MOMENTS.map(({ date, stage, channel, event, action, title, slip }) => (
          <li key={date}>
            <div className="moment">
              <div className="dateline"><span>{date}</span>{channel}</div>
              <h3>{stage}</h3>
              <p>{event}</p>
              <p>{action}</p>
            </div>
            <div className="slip">
              <div className="bar"><strong>{title}</strong><Mark /></div>
              {slip}
            </div>
          </li>
        ))}
      </ol>
      <div className="three stats">
        <div><b>1</b><p>voyage, four channels</p></div>
        <div><b>4</b><p>drafts sent by you</p></div>
        <div><b>0</b><p>external sends by Fix</p></div>
      </div>
    </section>
  );
}
