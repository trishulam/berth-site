const CHANNELS = [
  ["Any email", "Fix reads the mailboxes you choose in Outlook, Gmail or IMAP and puts replies in Drafts."],
  ["WhatsApp", "Choose the broker chats Fix follows. Ask about a position or a cargo in your desk group."],
  ["ChatGPT / Claude", "Connect via MCP to ask about the market, check a vessel’s history or pull up a fixture in your AI app."],
  ["Live Desk Board", "Your live market, book, fixtures and schedule. Always current, zero data entry."],
];

export function Channels() {
  return (
    <section id="lives">
      <h2>Where Fix lives today</h2>
      <dl className="channels">
        {CHANNELS.map(([name, description]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Trust() {
  return (
    <section className="trust" aria-label="How it works">
      <div className="wrap three">
        <div><h3>Works in your tools</h3><p>Any email (Outlook, Gmail, IMAP), WhatsApp, Teams and your AI app.</p></div>
        <div><h3>Learns &amp; watches</h3><p>Adapts to your desk rules, keeps watches on open threads and builds Excel, Word and PDFs on demand.</p></div>
        <div><h3>You control access</h3><p>You choose the mailboxes and chats. Nothing leaves without your click.</p></div>
      </div>
    </section>
  );
}

export function NightWatch({ priority = false }: { priority?: boolean }) {
  return (
    // The original proportions keep the entire vessel in frame.
    // eslint-disable-next-line @next/next/no-img-element
    <img className="ship" src="/assets/night-watch.webp" width="1920" height="1080"
      alt="A bulk carrier at night with its deck cranes lit"
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
  );
}
