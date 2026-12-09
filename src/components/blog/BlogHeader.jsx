import styles from "./BlogHeader.module.css";

const TOPICS = ["AI evals", "Voice AI", "Discovery", "Experimentation", "Shipping", "Requirements", "Analytics"];

function Star() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

/** Kinetic header for /blog: big type, a specific intro, stats computed from the posts. */
export default function BlogHeader({ stats }) {
  const row = (
    <span className={styles.copy}>
      {TOPICS.map((t) => (
        <span key={t} className={styles.item}>{t}<Star /></span>
      ))}
    </span>
  );

  return (
    <section className={styles.header} aria-labelledby="blog-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.lead}>
          <p className="eyebrow">Writing · Field notes from AI product work</p>
          <h1 id="blog-title" className={styles.title}>
            <span className={styles.line}><span className={styles.word}>Field</span></span>
            <span className={styles.line}>
              <span className={`${styles.word} ${styles.outline}`}>notes</span>
              <span className={styles.dot} aria-hidden="true">.</span>
            </span>
          </h1>
        </div>

        <div className={styles.side}>
          <p className={styles.intro}>
            Working notes from a PM who builds AI products. How to write evals that tell you whether a model
            change is actually better, what makes voice AI feel trustworthy, and the discovery, experimentation
            and shipping habits that keep a team pointed at outcomes instead of output.
          </p>
          <dl className={styles.stats}>
            <div>
              <dt>Notes</dt>
              <dd>{String(stats.count).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>Minutes of reading</dt>
              <dd>{stats.minutes}</dd>
            </div>
            <div>
              <dt>Topics</dt>
              <dd>{String(stats.topics).padStart(2, "0")}</dd>
            </div>
          </dl>
          {stats.latestLabel && (
            <p className={styles.updated}>
              Last note <time dateTime={stats.latest}>{stats.latestLabel}</time>
            </p>
          )}
        </div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {row}
          {row}
        </div>
      </div>
    </section>
  );
}
