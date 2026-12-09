import SectionHead from "./SectionHead";
import BentoTile from "./bento/BentoTile";
import { serviceDemos } from "./bento/ServiceDemos";
import { Icon } from "./Icons";
import { services } from "@/lib/data";
import styles from "./Services.module.css";

// Grid placement and tone per service (keyed by its icon). Areas follow data order,
// so reading order matches the visual order row by row.
const LAYOUT = {
  search: { area: "disc", tone: "blush2", split: true },
  doc: { area: "prd", tone: "white" },
  spark: { area: "ai", tone: "night", split: true, big: true },
  map: { area: "road", tone: "wine" },
  chart: { area: "ab", tone: "garnet" },
  rocket: { area: "ship", tone: "white", split: true },
};

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="wrap">
        <SectionHead eyebrow="01 · What I do" title="Product work, end to end">
          From a fuzzy goal to a shipped product, with the evidence to show it worked.
        </SectionHead>

        <ul className={styles.grid}>
          {services.map((svc) => {
            const cfg = LAYOUT[svc.icon] || { area: "", tone: "white" };
            const Demo = serviceDemos[svc.icon];
            return (
              <BentoTile
                as="li"
                key={svc.title}
                tone={cfg.tone}
                className={`${styles.tile} ${styles[cfg.area] || ""} ${cfg.split ? styles.split : ""} ${cfg.big ? styles.big : ""}`}
              >
                {Demo && (
                  <div className={styles.demo} aria-hidden="true">
                    <Demo />
                  </div>
                )}
                <div className={styles.copy}>
                  <span className={styles.icon}><Icon name={svc.icon} size={20} /></span>
                  <h3 className={styles.title}>{svc.title}</h3>
                  <p className={styles.desc}>{svc.desc}</p>
                  <ul className={styles.tags} aria-label={`${svc.title} tags`}>
                    {svc.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </BentoTile>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
