"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "./Mark";
import CallLink from "./CallLink";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    close();
  }, [path]);

  return (
    <nav className="nav" aria-label="Main" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Berth" onClick={close}>
          <Mark />Berth
        </Link>
        <button ref={toggle} type="button" className="burger" aria-controls="menu"
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <div className={open ? "menu open" : "menu"} id="menu">
          <Link href="/fix" aria-current={path === "/fix" ? "page" : undefined} onClick={close}>Fix</Link>
          <Link href="/film" aria-current={path === "/film" ? "page" : undefined} onClick={close}>Film</Link>
          <Link href="/#lifecycle" onClick={close}>How it works</Link>
          <Link href="/#thesis" onClick={close}>Why Berth</Link>
          <Link href={path === "/fix" ? "#faq" : "/#faq"} onClick={close}>FAQ</Link>
        </div>
        <CallLink onClick={close} />
      </div>
    </nav>
  );
}
