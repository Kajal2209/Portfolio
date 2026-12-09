import Link from "next/link";
import Magnetic from "../kit/Magnetic";
import styles from "./BlogOutro.module.css";

/** Closing strip: from the notes to the work and to a conversation. */
export default function BlogOutro({ heading = "The notes come from the work", headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className={styles.outro} aria-labelledby="blog-outro-title">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <p className="eyebrow">Next stop</p>
          <H id="blog-outro-title" className={styles.title}>
            {heading}
          </H>
          <p className={styles.text}>
            See the AI product work behind these notes, with the evidence linked. Or tell me what you are
            building.
          </p>
        </div>
        <div className={styles.ctas}>
          <Magnetic>
            <Link href="/#work" className="btn btn--primary">See the work</Link>
          </Magnetic>
          <Magnetic>
            <Link href="/#contact" className="btn btn--ghost">Get in touch</Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
