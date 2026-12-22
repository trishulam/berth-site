import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap section">
      <h1 className="missing">This page does not exist.</h1>
      <div className="cta-row"><Link className="textlink" href="/">Go to the home page <Arrow /></Link></div>
    </main>
  );
}
