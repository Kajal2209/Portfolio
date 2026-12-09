import Link from "next/link";
import Magnetic from "../kit/Magnetic";
import styles from "./BlogOutro.module.css";

const LINKS = [
  { href: "/#work", label: "See the work", primary: true },
  { href: "/#contact", label: "Get in touch" },
];
const TEXT = "See the AI product work behind these notes, with the evidence linked. Or tell me what you are building.";

/** Closing strip: from the notes to the work and to a conversation. Copy and links are overridable. */
export default function BlogOutro({
  heading = "The notes come from the work",
  text = TEXT,
  links = LINKS,
  headingLevel = 2,
}) {
  const H = `h${headingLevel}`;
  return (
    <section className={styles.outro} aria-labelledby="blog-outro-title">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <p className="eyebrow">Next stop</p>
          <H id="blog-outro-title" className={styles.title}>
            {heading}
          </H>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.ctas}>
          {links.map((l) => (
            <Magnetic key={l.href}>
              <Link href={l.href} className={`btn ${l.primary ? "btn--primary" : "btn--ghost"}`}>{l.label}</Link>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
}
