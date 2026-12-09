import SectionHead from "./SectionHead";
import ProjectTile from "./bento/ProjectTile";
import styles from "./Projects.module.css";

const RESULT_TONES = ["garnet", "wine"];

// Receives plain case study objects from the server page (drafts already filtered in production).
export default function Projects({ items = [] }) {
  // Shipped work with a number leads; drafts and anything without a result follow as small tiles.
  const shipped = items.filter((p) => p.result && !p.draft);
  const pending = items.filter((p) => !p.result || p.draft);
  const [featured, ...rest] = shipped;
  const pendingSpan = styles[`pending${Math.min(pending.length, 3)}`] || "";

  let i = 0;
  return (
    <section id="work" className={styles.section}>
      <div className="wrap">
        <SectionHead
          eyebrow="02 · Selected work"
          title={<>Proof, not <span className="title--outline">promises</span></>}
        >
          Shipped products, each with a number I can defend.
        </SectionHead>

        <ul className={`${styles.grid} ${rest.length === 1 ? styles.single : ""}`}>
          {featured && (
            <ProjectTile item={featured} index={i++} variant="featured" tone="blush" className={styles.featured} />
          )}
          {rest.map((p, n) => (
            <ProjectTile
              key={p.slug}
              item={p}
              index={i++}
              variant="result"
              tone={RESULT_TONES[n % RESULT_TONES.length]}
              className={styles.side}
            />
          ))}
          {pending.map((p) => (
            <ProjectTile key={p.slug} item={p} index={i++} variant="draft" tone="ink" className={pendingSpan} />
          ))}
        </ul>
      </div>
    </section>
  );
}
