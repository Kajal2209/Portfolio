import Link from "next/link";
import styles from "./ArticleHero.module.css";

/**
 * Article hero band. All labels (dateLabel, wordsLabel) are formatted on the server.
 * Back link and number label default to the blog; `post.product` shows as a kicker.
 */
export default function ArticleHero({
  post,
  number,
  backHref = "/blog",
  backLabel = "All notes",
  numberLabel = "Note",
}) {
  return (
    <header className={styles.hero}>
      <span className={styles.ghost} aria-hidden="true">{post.product || post.tags[0] || "Notes"}</span>

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.topline}>
          <Link href={backHref} className={styles.back}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {backLabel}
          </Link>
          {number && <span className={styles.no}>{numberLabel} {String(number).padStart(2, "0")}</span>}
        </div>

        {post.tags.length > 0 && (
          <ul className={styles.tags} aria-label="Topics">
            {post.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}

        {post.product && <p className={styles.product}>{post.product}</p>}
        <h1 className={styles.title}>{post.title}</h1>
        {post.excerpt && <p className={styles.dek}>{post.excerpt}</p>}

        <dl className={styles.meta}>
          <div>
            <dt>Published</dt>
            <dd><time dateTime={post.date}>{post.dateLabel}</time></dd>
          </div>
          <div>
            <dt>Reading time</dt>
            <dd>{post.readTime}</dd>
          </div>
          <div>
            <dt>Length</dt>
            <dd>{post.wordsLabel} words</dd>
          </div>
          <div>
            <dt>Written by</dt>
            <dd>Kajal Paliwal</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
