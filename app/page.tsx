import Hero from "@/components/Hero";
import Lifecycle from "@/components/Lifecycle";
import { Channels, Trust } from "@/components/Desk";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Lifecycle />
        <section className="paper" id="thesis">
          <div className="wrap">
            <div className="split section">
              <div>
                <h2>Why Berth</h2>
                <p className="thesis-lead">A rate comes in by email. A broker revises it on WhatsApp. By the time you open Teams, which number counts?</p>
                <p>Fix follows the voyage across the channels you choose, learns your desk’s rules, keeps watches on open threads, and builds finished Excel, Word and PDF files on demand.</p>
              </div>
              <Channels />
            </div>
            <div className="founder">
              <span className="label">From the desk</span>
              <h3>Vamsi Krishna, <em>Founder</em></h3>
              <p>Third-generation shipping family. Built AI at Google and UPenn.</p>
            </div>
          </div>
        </section>
        <Trust />
        <Faq />
      </main>
    </>
  );
}
