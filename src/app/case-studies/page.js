import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getAllCaseStudies, formatDate } from "@/lib/posts";

export const metadata = {
  title: "Case Studies — Kajal Paliwal",
  description:
    "Product teardowns by Kajal Paliwal — Cursor, Duolingo, Notion AI, and Spotify Discover Weekly, analysed for the decisions behind the metrics.",
};

export default function CaseStudyIndex() {
  const studies = getAllCaseStudies();

  return (
    <main>
      <section className="blog-hero">
        <div className="container">
          <Reveal as="p" className="section-label">Teardowns</Reveal>
          <Reveal as="h1" delay={0.05}>Products I didn&apos;t build, taken apart.</Reveal>
          <Reveal as="p" delay={0.1}>
            Each one follows the same frame — the bet, the job, the metric that
            matters, three decisions, where it&apos;s fragile, and what I&apos;d ship next.
            Facts are sourced and dated; the arguments are mine.
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <ul className="blog-list">
          {studies.map((study, i) => (
            <Reveal as="li" key={study.slug} delay={i * 0.05}>
              <Link href={`/case-studies/${study.slug}`} className="post-row" data-cursor="Read">
                <span className="post-row__date">
                  {study.product && <b className="post-row__product">{study.product}</b>}
                  {formatDate(study.date)}
                </span>
                <div>
                  <h2 className="post-row__title">{study.title}</h2>
                  <p className="post-row__excerpt">{study.excerpt}</p>
                  <div className="post-row__tags">
                    {study.tags.map((t) => <span key={t}>{t}</span>)}
                    <span>{study.readTime}</span>
                  </div>
                </div>
                <span className="post-row__arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}
