function Attachment({ name }: { name: "Estimate" | "Laytime" }) {
  return (
    <div className="slip-foot">
      <svg width="15" height="18" viewBox="0 0 15 18" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M1 1h8l5 5v11H1zM9 1v5h5M4 9h7M4 12h7M7 9v6" />
      </svg>
      Anchor-Bay-{name}.xlsx
    </div>
  );
}

const MOMENTS = [
  {
    date: "Monday", stage: "Match", channel: "Email + WhatsApp",
    event: "Anchor Bay opens at Fujairah in six days, with no cargo.",
    action: "Fix reads the morning’s mail and chats, and finds 58,000 t of salt from Kandla to Chittagong.",
    title: "Draft · Inbox",
    slip: (
      <>
        <div className="recipient">To <strong>Charterers’ broker</strong><button disabled>Send</button></div>
        <p className="enquiry">
          We would be grateful if charterers could kindly consider MV Anchor Bay
          for 58,000 t salt, Kandla / Chittagong, laycan 14–20 January.
        </p>
      </>
    ),
  },
  {
    date: "Monday", stage: "Price", channel: "Voyage estimate",
    event: "Kandla is 790 nm from Fujairah.",
    action: "Fix works out the freight that pays her, and drafts the offer at USD 14.50.",
    title: "TCE workbook",
    slip: (
      <>
        <dl className="estimate">
          <div><dt>Freight</dt><dd>USD 14.50 per t</dd></div>
          <div><dt>Duration</dt><dd>20.4 days</dd></div>
          <div><dt>TCE</dt><dd>$16,500 / day</dd></div>
          <div><dt>Status</dt><dd>Draft ready</dd></div>
        </dl>
        <Attachment name="Estimate" />
      </>
    ),
  },
  {
    date: "Friday", stage: "Check", channel: "Charter party",
    event: "The charter party arrives after the ship is fixed.",
    action: "Fix reads every line against what was agreed, and marks the one that changed.",
    title: "Charter party · Clause 7",
    slip: (
      <>
        <dl className="comparison">
          <div><dt>Agreed</dt><dd>Three banking days</dd></div>
          <div><dt>They wrote</dt><dd>Five banking days <span>Changed</span></dd></div>
        </dl>
        <p className="slip-foot">Correction marked in the Word file</p>
      </>
    ),
  },
  {
    date: "Five weeks later", stage: "Settle", channel: "Laytime",
    event: "Discharge finishes at Chittagong.",
    action: "Fix counts the laytime hour by hour from the Statement of Facts, and prepares the claim.",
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
        <p>Sample voyage · MV Anchor Bay</p>
      </div>
      <ol className="ledger">
        {MOMENTS.map(({ date, stage, channel, event, action, title, slip }) => (
          <li key={stage}>
            <div className="moment">
              <div className="dateline"><span>{date}</span>{channel}</div>
              <h3>{stage}</h3>
              <p>{event}</p>
              <p>{action}</p>
            </div>
            <div className="slip">
              <div className="bar"><strong>{title}</strong></div>
              {slip}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
