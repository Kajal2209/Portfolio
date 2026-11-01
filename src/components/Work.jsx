import Link from "next/link";
import Reveal from "./Reveal";
import { visibleCaseStudies } from "@/lib/data";

export default function Work() {
  const ai = visibleCaseStudies.filter((c) => c.kind === "ai");
  const pm = visibleCaseStudies.filter((c) => c.kind === "pm");

  return (
    <section id="work">
      <div className="wrap">
        {ai.length > 0 && (
          <>
            <Reveal as="h2" className="section-title">AI work</Reveal>
            <div className="ai-grid">
              {ai.map((c) => (
                <Reveal key={c.slug}>
                  <Link href={`/work/${c.slug}`} className="ai-card">
                    <span className="label">{c.label}{c.draft && " · draft"}</span>
                    <h3>{c.title}</h3>
                    <p>{c.summary}</p>
                    {c.result && <p className="ai-card__result"><b>{c.result.value}</b> {c.result.label}</p>}
                    <span className="more">Read the case study →</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal as="h2" className="section-title section-title--next">PM foundations</Reveal>
        <ul className="pm-list">
          {pm.map((c) => (
            <Reveal as="li" key={c.slug}>
              <Link href={`/work/${c.slug}`} className="pm-row">
                <b className="pm-row__value">{c.result.value}</b>
                <span className="pm-row__body">
                  <span className="pm-row__title">{c.title}</span>
                  <span className="pm-row__label">{c.result.label}</span>
                </span>
                <span className="pm-row__arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
