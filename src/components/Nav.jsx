"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { profile } from "@/lib/data";
import s from "./Nav.module.css";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "teardowns", label: "Teardowns", href: "/case-studies" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact" },
];

// Every homepage section, so the highlight clears while the hero or services are in view.
const SECTION_IDS = ["top", "services", "work", "process", "experience", "about", "contact"];
const MOTION_KEY = "kp-motion";
const EASE = [0.16, 1, 0.3, 1];

function Monogram({ onClick }) {
  return (
    <Link href="/" className={s.brand} aria-label="Kajal Paliwal, home" onClick={onClick}>
      <span className={s.mono} aria-hidden="true">KP</span>
      <span className={s.brandName} aria-hidden="true">Kajal Paliwal</span>
    </Link>
  );
}

function MotionToggle({ paused, onToggle, className }) {
  return (
    <button
      type="button"
      className={`${s.motionBtn} ${className || ""}`}
      aria-pressed={paused}
      onClick={onToggle}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
        {paused ? (
          <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
        ) : (
          <g fill="currentColor">
            <rect x="2.5" y="1.5" width="3" height="11" rx="1" />
            <rect x="8.5" y="1.5" width="3" height="11" rx="1" />
          </g>
        )}
      </svg>
      <span>Pause motion</span>
    </button>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  const menuBtnRef = useRef(null);
  const sheetRef = useRef(null);
  const openRef = useRef(open);
  openRef.current = open;

  // ---- motion preference (persisted, mirrored on <html data-motion>) ----
  useEffect(() => {
    let stored = null;
    try { stored = window.localStorage.getItem(MOTION_KEY); } catch {}
    if (stored === "paused") setPaused(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (paused) root.setAttribute("data-motion", "paused");
    else root.removeAttribute("data-motion");
    try { window.localStorage.setItem(MOTION_KEY, paused ? "paused" : "on"); } catch {}
  }, [paused]);

  const togglePaused = useCallback(() => setPaused((p) => !p), []);

  // ---- active section ----
  useEffect(() => {
    if (!isHome) { setActive(null); return undefined; }
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  // ---- condense + hide on scroll down / reveal on scroll up ----
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      const hero = isHome ? document.getElementById("top") : null;
      const threshold = hero ? hero.offsetHeight : 400;
      if (reduce.matches || openRef.current || y <= threshold) {
        setHidden(false);
      } else if (y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4) {
        setHidden(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // ---- mobile sheet: scroll lock, Escape, focus trap, close on desktop resize ----
  const closeMenu = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => menuBtnRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        sheetRef.current?.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') || []
      );
    window.requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && (document.activeElement === first || !sheetRef.current.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !sheetRef.current.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = (e) => e.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, closeMenu]);

  // Close the sheet whenever the route changes.
  useEffect(() => { setOpen(false); }, [pathname]);

  const current = isHome ? active : pathname.startsWith("/blog") ? "blog" : pathname.startsWith("/case-studies") ? "teardowns" : null;
  const hrefFor = (l) => l.href || `/#${l.id}`;

  const headerCls = [s.header, scrolled && s.scrolled, hidden && !open && s.hidden].filter(Boolean).join(" ");

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className={s.skip}>Skip to content</a>

      <header className={headerCls} onFocusCapture={() => setHidden(false)}>
        <div className={s.util}>
          <div className={s.utilInner}>
            <p className={s.status}>
              <i className={s.dot} aria-hidden="true" />
              Open to PM &amp; AI PM roles
            </p>
            <p className={s.utilMid}>
              PM at {profile.employer} · {profile.location}
            </p>
            <ul className={s.utilLinks}>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>Email</a>
              </li>
              <li>
                <a href={profile.resume} download>Resume <span aria-hidden="true">↓</span></a>
              </li>
            </ul>
          </div>
        </div>

        <div className={s.bar}>
          <div className={s.barInner}>
            <Monogram />

            <nav className={s.links} aria-label="Primary">
              <ul>
                {LINKS.map((l) => (
                  <li key={l.id}>
                    <Link
                      href={hrefFor(l)}
                      className={s.link}
                      aria-current={current === l.id ? (l.href ? "page" : "location") : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={s.actions}>
              <MotionToggle paused={paused} onToggle={togglePaused} />
              <Link href="/#contact" className={`btn btn--primary btn--sm ${s.cta}`}>
                Get in touch
              </Link>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              className={s.menuBtn}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
                <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={sheetRef}
            id="site-menu"
            className={s.sheet}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <div className={s.sheetTop}>
              <Monogram onClick={() => closeMenu(false)} />
              <button type="button" className={s.menuBtn} onClick={() => closeMenu()}>
                <span className="sr-only">Close menu</span>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
                  <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Primary" className={s.sheetNav}>
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
              >
                {LINKS.map((l) => (
                  <motion.li
                    key={l.id}
                    variants={{
                      hidden: { opacity: 0, y: 28 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                  >
                    <Link
                      href={hrefFor(l)}
                      className={s.sheetLink}
                      aria-current={current === l.id ? (l.href ? "page" : "location") : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              className={s.sheetFoot}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.4 } }}
            >
              <Link href="/#contact" className="btn btn--primary" onClick={() => closeMenu(false)}>
                Get in touch
              </Link>
              <MotionToggle paused={paused} onToggle={togglePaused} className={s.motionBtnSheet} />
              <div className={s.sheetContact}>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.resume} download>Resume (PDF)</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
