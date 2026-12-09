"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Toc.module.css";

/**
 * "On this page" for the article's h2s. Wide screens get a sticky list, narrow screens a
 * <details>; only one is displayed at a time (display: none hides the other from AT too).
 * The current section comes from an IntersectionObserver on the headings.
 */
export default function Toc({ headings }) {
  const items = headings.filter((h) => h.depth === 2);
  const [active, setActive] = useState(items[0]?.id ?? null);
  const visible = useRef(new Set());
  const detailsRef = useRef(null);

  useEffect(() => {
    const els = items.map((h) => document.getElementById(h.id)).filter(Boolean);
    if (!els.length) return undefined;
    const order = els.map((el) => el.id);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.current.add(e.target.id);
          else visible.current.delete(e.target.id);
        }
        // Topmost heading in the reading band wins.
        const first = order.find((id) => visible.current.has(id));
        if (first) { setActive(first); return; }
        // None in the band: the current section is the last heading above it.
        let above = null;
        for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight * 0.3) above = el.id;
        setActive(above ?? order[0]);
      },
      { rootMargin: "-72px 0px -62% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // headings come from the server and never change for a page, so this runs once
  }, []);

  if (!items.length) return null;

  const list = (onPick) => (
    <ol className={styles.list}>
      {items.map((h, i) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className={styles.link}
            aria-current={active === h.id ? "location" : undefined}
            onClick={() => { setActive(h.id); if (onPick) onPick(); }}
          >
            <span className={styles.n} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span>{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className={styles.wide} aria-label="On this page">
        <p className={styles.head}>On this page</p>
        {list()}
        <a href="#main" className={styles.top}>Back to top</a>
      </nav>

      <details ref={detailsRef} className={styles.narrow}>
        <summary className={styles.summary}>
          <span>On this page</span>
          <span className={styles.chev} aria-hidden="true" />
        </summary>
        <nav aria-label="On this page">
          {list(() => { if (detailsRef.current) detailsRef.current.open = false; })}
        </nav>
      </details>
    </>
  );
}
