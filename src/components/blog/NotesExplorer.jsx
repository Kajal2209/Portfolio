"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useCalm } from "../kit/useCalm";
import NoteCard from "./NoteCard";
import styles from "./NotesExplorer.module.css";

const EASE = [0.16, 1, 0.3, 1];
const TONES = ["wine", "white", "garnet", "blush2", "ink"];

/**
 * Topic chips + bento grid. The newest note in the current filter is the lead tile.
 * `posts` arrive sorted newest first with dateLabel already formatted on the server.
 * Wording and links default to the blog; other collections pass their own.
 * A tag carried by every entry would just repeat "All", so it gets no chip.
 */
export default function NotesExplorer({
  posts,
  tags,
  basePath = "/blog",
  ctaLabel = "Read note",
  singular = "note",
  plural = "notes",
}) {
  const [active, setActive] = useState(null);
  const calm = useCalm();

  // Stable tone per post, so a card keeps its colour while the grid reflows.
  const toneOf = useMemo(() => {
    const map = new Map();
    posts.forEach((p, i) => map.set(p.slug, TONES[(i + TONES.length - 1) % TONES.length]));
    return map;
  }, [posts]);
  const numberOf = useMemo(() => {
    const map = new Map();
    posts.forEach((p, i) => map.set(p.slug, posts.length - i));
    return map;
  }, [posts]);

  const chips = posts.length > 1 ? tags.filter((t) => t.count < posts.length) : tags;
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts;
  const status = active
    ? `${shown.length} ${shown.length === 1 ? singular : plural} on ${active}`
    : `All ${posts.length} ${plural}`;

  const t = calm ? { duration: 0 } : { duration: 0.5, ease: EASE };

  return (
    <div className={styles.explorer}>
      <div className={styles.bar}>
        <div className={styles.chips} role="group" aria-label={`Filter ${plural} by topic`}>
          <button
            type="button"
            className={styles.chip}
            aria-pressed={active === null}
            onClick={() => setActive(null)}
          >
            All <span className={styles.count}>{posts.length}</span>
          </button>
          {chips.map(({ tag, count }) => (
            <button
              key={tag}
              type="button"
              className={styles.chip}
              aria-pressed={active === tag}
              onClick={() => setActive((cur) => (cur === tag ? null : tag))}
            >
              {tag} <span className={styles.count}>{count}</span>
            </button>
          ))}
        </div>
        <p className={styles.status} aria-live="polite" aria-atomic="true">
          <span className={styles.statusDot} aria-hidden="true" />
          {status}
        </p>
      </div>

      <LayoutGroup>
        <ul className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((post, i) => {
              const featured = i === 0;
              return (
                <motion.li
                  key={post.slug}
                  layout="position"
                  className={`${styles.item} ${featured ? styles.lead : ""}`}
                  initial={{ opacity: 0, scale: calm ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: calm ? 1 : 0.96 }}
                  transition={t}
                >
                  <NoteCard
                    post={post}
                    variant={featured ? "featured" : "card"}
                    tone={featured ? "night" : toneOf.get(post.slug)}
                    index={numberOf.get(post.slug)}
                    label={featured ? (active ? `Latest on ${active}` : `Latest ${singular}`) : undefined}
                    headingLevel={2}
                    basePath={basePath}
                    ctaLabel={ctaLabel}
                  />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </LayoutGroup>

      {shown.length === 0 && (
        <p className={styles.empty}>
          Nothing under that topic yet.{" "}
          <button type="button" className={styles.reset} onClick={() => setActive(null)}>Show all {plural}</button>
        </p>
      )}
    </div>
  );
}
