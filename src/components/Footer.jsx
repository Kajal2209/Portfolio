"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { profile, visibleCaseStudies } from "@/lib/data";
import NightScene from "./NightScene";
import s from "./Footer.module.css";

const bookHref = `mailto:${profile.email}?subject=${encodeURIComponent("Let's talk: PM / AI PM role")}`;

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Teardowns", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

// Fixed positions so server and client render the same markup.
const stars = [
  [4, 18, 0], [11, 62, 1.4], [19, 34, 2.6], [27, 82, 0.8], [36, 12, 3.1],
  [47, 48, 1.9], [58, 22, 0.3], [66, 70, 2.2], [74, 8, 3.6], [82, 42, 1.1],
  [90, 76, 2.9], [96, 28, 0.6],
];

function Arrow({ external }) {
  return (
    <span className={external ? s.arrExt : s.arr} aria-hidden="true">
      {external ? "↗" : "→"}
    </span>
  );
}

export default function Footer() {
  const gridRef = useRef(null);

  // Column reveal: content stays visible unless JS is running and motion is allowed.
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "paused";
    if (still || !("IntersectionObserver" in window)) return;
    el.dataset.reveal = "armed";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const backToTop = (e) => {
    e.preventDefault();
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "paused";
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
    const target = document.getElementById("top") || document.getElementById("main") || document.body;
    if (target !== document.body && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };

  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <div className={s.stars} aria-hidden="true">
          {stars.map(([x, y, d], i) => (
            <span key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
          ))}
        </div>

        <div className={`wrap ${s.inner}`}>
          <div className={s.cta}>
            <h2 className={s.headline}>
              <span>Let&apos;s build</span>
              <span className={s.outline}>AI people trust.</span>
            </h2>
            <div className={s.ctaSide}>
              <a className={s.email} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className={s.ctaBtns}>
                <a href={bookHref} className="btn btn--primary">Book a call</a>
                <a href={profile.linkedin} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <div className={s.grid} ref={gridRef}>
            <div className={`${s.col} ${s.brand}`} style={{ "--i": 0 }}>
              <p className={s.name}>{profile.name}</p>
              <p className={s.bio}>Product Manager for AI products. From ambiguous goals to shipped, trusted features.</p>
            </div>

            <nav className={s.col} style={{ "--i": 1 }} aria-label="Footer">
              <h3 className="eyebrow">Navigate</h3>
              <ul className={s.links}>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={s.link}>
                      {l.label}
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={s.col} style={{ "--i": 2 }}>
              <h3 className="eyebrow">Case studies</h3>
              <ul className={s.links}>
                {visibleCaseStudies.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/work/${c.slug}`} className={s.link}>
                      {c.title}
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.col} style={{ "--i": 3 }}>
              <h3 className="eyebrow">Connect</h3>
              <ul className={s.links}>
                <li>
                  <a href={profile.linkedin} className={s.link} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                    <Arrow external />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className={s.link}>
                    Email
                    <Arrow />
                  </a>
                </li>
                <li>
                  <a href={profile.resume} className={s.link} download>
                    Resume (PDF)
                    <Arrow />
                  </a>
                </li>
                <li>
                  <a href={bookHref} className={s.link}>
                    Book a call
                    <Arrow />
                  </a>
                </li>
              </ul>
            </div>

            <div className={s.col} style={{ "--i": 4 }}>
              <h3 className="eyebrow">Now</h3>
              <ul className={s.now}>
                <li>PM at {profile.employer}</li>
                <li>{profile.location} · IST</li>
                <li className={s.open}>
                  <i aria-hidden="true" />
                  Open to PM &amp; AI PM roles
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={s.scene}>
        <div className={s.art}>
          <NightScene />
        </div>
        <div className={s.bar}>
          <div className={`wrap ${s.barInner}`}>
            <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
            <p className={s.tagline}>Designed under the same moon, in Bangalore</p>
            <a href="#top" className={s.toTop} onClick={backToTop}>
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
