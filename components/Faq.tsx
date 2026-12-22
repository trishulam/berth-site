const QUESTIONS = [
  ["Who is it for?", "Dry-bulk operators, owners’ chartering desks, cargo charterers, and shipbrokers."],
  ["How do we start?", "Book a 20-minute call, or forward one voyage pack (CP, SOF, draft B/L) to a dedicated Fix address and Fix replies directly with the checks and Excel sheet. No inbox access needed."],
  ["Does Fix learn how our desk works?", "Yes. Correct Fix once on fleet rules, clauses or draft tone, and it remembers for future runs. Isolated per desk, never pooled with other clients."],
  ["Can Fix send a message for me?", "Fix prepares a draft. You review it, make any changes and click Send. Fix never contacts a counterparty on its own."],
  ["Who controls access to our mail and chats?", "You choose the mailboxes and chats. Fix never exposes a browsable archive of your mail, and nothing leaves the desk without your click."],
  ["Do we need ChatGPT or Claude?", "No. You can work with Fix by email, WhatsApp or Teams. If you already use an AI app that supports MCP, you can connect it to ask about your desk’s book."],
];

export default function Faq() {
  return (
    <section className="wrap section split" id="faq">
      <h2>Questions</h2>
      <div className="faq">
        {QUESTIONS.map(([question, answer], index) => (
          <details key={question} open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
