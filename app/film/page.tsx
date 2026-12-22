import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import CallLink from "@/components/CallLink";
import FilmPlayer from "@/components/FilmPlayer";
import { FILM_LENGTH, FILM_POSTER, FILM_SRC } from "@/components/film";

const TITLE = "Fix by Berth · The film";
const DESC = "Under two minutes with Fix by Berth: a chartering colleague inside your email, WhatsApp and ChatGPT.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  openGraph: {
    title: TITLE, description: DESC, type: "video.other",
    images: [{ url: FILM_POSTER, width: 1920, height: 1080, alt: "Fix by Berth" }],
    videos: [{ url: `https://berthmaritime.com${FILM_SRC}`, type: "video/mp4", width: 1920, height: 1080 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [FILM_POSTER] },
};

export default function FilmPage() {
  return (
    <main className="filmpage">
      <div className="wrap">
        <div className="fp-box">
          <div className="fp-top">
            <span className="label">Fix by Berth</span>
            <span className="label">The film · {FILM_LENGTH}</span>
          </div>
          <FilmPlayer />
          <div className="fp-foot">
            <p className="fp-line">A chartering colleague inside your email, WhatsApp and ChatGPT. Works where you do. You send every message.</p>
            <div className="cta-row">
              <CallLink />
              <Link className="textlink" href="/fix">See Fix at work <Arrow /></Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
