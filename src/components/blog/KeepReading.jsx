import Link from "next/link";
import NoteCard from "./NoteCard";
import styles from "./KeepReading.module.css";

const TONES = ["night", "garnet"];

/** Up to two related notes (by shared tags, else newest), as cards. */
export default function KeepReading({ posts }) {
  if (!posts.length) return null;
  return (
    <section className={styles.section} aria-labelledby="keep-reading">
      <div className={styles.head}>
        <h2 id="keep-reading" className={styles.title}>
          Keep <span className={styles.outline}>reading</span>
        </h2>
        <Link href="/blog" className={styles.all}>All notes</Link>
      </div>
      <ul className={styles.grid}>
        {posts.map((p, i) => (
          <li key={p.slug}>
            <NoteCard
              post={p}
              tone={TONES[i % TONES.length]}
              headingLevel={3}
              label={p.sharedTags?.length ? `Also on ${p.sharedTags[0]}` : "More notes"}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
