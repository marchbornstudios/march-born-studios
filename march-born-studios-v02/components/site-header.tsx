"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="wordmark" aria-label="March Born Studios home">
          <span className="wordmark-main">MARCH BORN</span>
          <span className="wordmark-sub">STUDIOS</span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
          <a className="nav-book" href="https://march-born-studios.as.me/" target="_blank" rel="noreferrer">Book a session <span>↗</span></a>
        </nav>
      </div>
    </header>
  );
}
