import Link from "next/link";
import Reveal from "./Reveal";
import { getAllCaseStudies, formatDate } from "@/lib/posts";

export default function CaseStudies() {
  const studies = getAllCaseStudies();
  if (studies.length === 0) return null;

  return (
    <section className="studies" id="case-studies">
      <div className="head studies__head">
        <div>
          <Reveal as="p" className="section-label">05 — Case Studies</Reveal>
          <Reveal as="h2" className="section-title" delay={0.05}>Teardowns of products I didn&apos;t build.</Reveal>
          <Reveal as="p" className="studies__lede" delay={0.1}>
            The bet, the job, the metric that matters, where it&apos;s fragile, and what
            I&apos;d ship next. Sourced facts, argued conclusions.
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <Link href="/case-studies" className="link-underline" data-cursor="All studies" style={{ fontFamily: "var(--mono)", color: "var(--pink-deep)" }}>
            All case studies →
          </Link>
        </Reveal>
      </div>

      <ul className="studies__grid">
        {studies.map((study, i) => (
          <Reveal as="li" key={study.slug} delay={(i % 2) * 0.06}>
            <Link href={`/case-studies/${study.slug}`} className="scard" data-cursor="Read">
              <span className="scard__product">{study.product}</span>
              <h3 className="scard__title">{study.title}</h3>
              <p className="scard__excerpt">{study.excerpt}</p>
              <footer className="scard__foot">
                <span>{formatDate(study.date)} · {study.readTime}</span>
                <span className="scard__arrow" aria-hidden="true">→</span>
              </footer>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
