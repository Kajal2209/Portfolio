import Link from "next/link";
import NoteCard from "./NoteCard";
import styles from "./KeepReading.module.css";

const TONES = ["night", "garnet"];

/** Up to two related entries (by shared tags, else newest), as cards. Defaults are the blog's. */
export default function KeepReading({
  posts,
  basePath = "/blog",
  ctaLabel = "Read note",
  allHref = "/blog",
  allLabel = "All notes",
  fallbackLabel = "More notes",
}) {
  if (!posts.length) return null;
  return (
    <section className={styles.section} aria-labelledby="keep-reading">
      <div className={styles.head}>
        <h2 id="keep-reading" className={styles.title}>
          Keep <span className={styles.outline}>reading</span>
        </h2>
        <Link href={allHref} className={styles.all}>{allLabel}</Link>
      </div>
      <ul className={styles.grid}>
        {posts.map((p, i) => (
          <li key={p.slug}>
            <NoteCard
              post={p}
              tone={TONES[i % TONES.length]}
              headingLevel={3}
              label={p.sharedTags?.length ? `Also on ${p.sharedTags[0]}` : fallbackLabel}
              basePath={basePath}
              ctaLabel={ctaLabel}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
