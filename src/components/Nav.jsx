"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icons";

const LINKS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [active, setActive] = useState("top");

  // Underline whichever homepage section is in view.
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  const current = pathname === "/" ? active : pathname.startsWith("/blog") ? "blog" : null;

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link href="/" className="nav__mark">
          <span className="nav__logo" aria-hidden="true">KP</span>
          Kajal Paliwal
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.id}
              href={l.href || `/#${l.id}`}
              className={current === l.id ? "is-active" : undefined}
              aria-current={current === l.id ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" className="btn btn--primary btn--sm">
          Hire me <Icon name="arrow" size={16} />
        </Link>
      </div>
    </header>
  );
}
