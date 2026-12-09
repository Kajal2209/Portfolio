"use client";

import Link from "next/link";
import tones from "../bento/Bento.module.css";
import styles from "./NoteCard.module.css";

function Arrow() {
  return (
    <svg className={styles.arrow} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * One note as a single link. Mouse position feeds --x / --y for a spotlight, and the
 * title gets an ink underline that draws in on hover or keyboard focus.
 * `variant="featured"` is the large lead tile; `headingLevel` keeps the outline right.
 * `basePath` and `ctaLabel` let other collections (case studies) reuse it; `post.product`,
 * when present, shows as a kicker above the title.
 * All strings (dateLabel included) are computed on the server.
 */
export default function NoteCard({
  post,
  tone = "white",
  variant = "card",
  index,
  headingLevel = 3,
  label,
  basePath = "/blog",
  ctaLabel = "Read note",
}) {
  const H = `h${headingLevel}`;
  const featured = variant === "featured";

  function onPointerMove(e) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--y", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  }

  return (
    <Link
      href={`${basePath}/${post.slug}`}
      className={`${styles.card} ${tones[tone] || ""} ${featured ? styles.featured : ""}`}
      onPointerMove={onPointerMove}
    >
      <span className={styles.spot} aria-hidden="true" />

      <div className={styles.top}>
        {typeof index === "number" && (
          <span className={styles.num} aria-hidden="true">{String(index).padStart(2, "0")}</span>
        )}
        {label && <span className={styles.label}>{label}</span>}
        <span className={styles.meta}>
          <time dateTime={post.date}>{post.dateLabel}</time>
          <span aria-hidden="true"> · </span>
          <span>{post.readTime}</span>
        </span>
      </div>

      <div className={styles.body}>
        {post.product && <p className={styles.kicker}>{post.product}</p>}
        <H className={styles.title}>
          <span className={styles.ink}>{post.title}</span>
        </H>
        <p className={styles.excerpt}>{post.excerpt}</p>
      </div>

      {featured && (
        <div className={styles.meter} aria-hidden="true">
          <span className={styles.meterNum}>{post.minutes}</span>
          <span className={styles.meterUnit}>min</span>
        </div>
      )}

      <div className={styles.foot}>
        <ul className={styles.tags} aria-label="Topics">
          {post.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <span className={styles.cta}>
          {ctaLabel} <Arrow />
        </span>
      </div>
    </Link>
  );
}
