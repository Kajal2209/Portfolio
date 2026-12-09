import styles from "./BlogHeader.module.css";

const TOPICS = ["AI evals", "Voice AI", "Discovery", "Experimentation", "Shipping", "Requirements", "Analytics"];
const INTRO =
  "Working notes from a PM who builds AI products. How to write evals that tell you whether a model " +
  "change is actually better, what makes voice AI feel trustworthy, and the discovery, experimentation " +
  "and shipping habits that keep a team pointed at outcomes instead of output.";

function Star() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

/**
 * Kinetic header for a collection index: big type, a specific intro, stats computed from
 * the entries. Defaults are the /blog copy; /case-studies passes its own.
 */
export default function BlogHeader({
  stats,
  eyebrow = "Writing · Field notes from AI product work",
  titleTop = "Field",
  titleBottom = "notes",
  intro = INTRO,
  topics = TOPICS,
  countLabel = "Notes",
  latestPrefix = "Last note",
  id = "blog-title",
}) {
  const row = (
    <span className={styles.copy}>
      {topics.map((t) => (
        <span key={t} className={styles.item}>{t}<Star /></span>
      ))}
    </span>
  );

  return (
    <section className={styles.header} aria-labelledby={id}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.lead}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 id={id} className={styles.title}>
            <span className={styles.line}><span className={styles.word}>{titleTop}</span></span>
            <span className={styles.line}>
              <span className={`${styles.word} ${styles.outline}`}>{titleBottom}</span>
              <span className={styles.dot} aria-hidden="true">.</span>
            </span>
          </h1>
        </div>

        <div className={styles.side}>
          <p className={styles.intro}>{intro}</p>
          <dl className={styles.stats}>
            <div>
              <dt>{countLabel}</dt>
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
              {latestPrefix} <time dateTime={stats.latest}>{stats.latestLabel}</time>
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
