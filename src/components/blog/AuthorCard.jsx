import Image from "next/image";
import Link from "next/link";
import styles from "./AuthorCard.module.css";

/** End-of-article author card. Facts only from the site's profile. */
export default function AuthorCard() {
  return (
    <aside className={styles.card} aria-labelledby="author-name">
      <div className={styles.avatar} aria-hidden="true">
        <Image src="/kajal-headshot.webp" alt="" width={360} height={360} sizes="112px" className={styles.img} />
      </div>
      <div className={styles.copy}>
        <p className={styles.kicker}>Written by</p>
        <p id="author-name" className={styles.name}>Kajal Paliwal</p>
        <p className={styles.role}>Product Manager, AI products</p>
        <p className={styles.line}>
          PM for AI products at SkillBrew.AI, an AI hiring platform, and previously PM at AutoText AI. Started as a
          frontend developer, now building from Bangalore.
        </p>
        <ul className={styles.links}>
          <li><Link href="/" className={styles.link}>About Kajal</Link></li>
          <li><Link href="/#contact" className={styles.link}>Get in touch</Link></li>
          <li>
            <a href="https://linkedin.com/in/kajal-paliwal" className={styles.link} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
