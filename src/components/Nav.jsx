"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/lib/data";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/#credentials", label: "Credentials" },
  { href: "/blog", label: "Blog" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="nav__mark" data-cursor="Home">KP</Link>
      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="link-underline hide-sm" data-cursor>
            {l.label}
          </Link>
        ))}
        <a href={profile.resumeUrl} download={profile.resumeFile} className="nav__cta nav__cta--ghost hide-sm" data-cursor="Download">
          Resume ↓
        </a>
        <Link href="/#contact" className="nav__cta" data-cursor="Say hi">Contact</Link>
      </nav>
    </header>
  );
}
