import Link from "next/link";
import { notFound } from "next/navigation";
import { showDrafts, visibleCaseStudies } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, siteUrl, breadcrumbJsonLd } from "@/lib/seo";

const SECTIONS = [
  { key: "context", title: "Context" },
  { key: "problem", title: "Problem", hint: "what was broken, and for whom" },
  { key: "decisions", title: "Decisions and trade-offs", hint: "what you chose, and what you rejected" },
  { key: "behavior", title: "Behavior spec", hint: "correct behavior, constraints, and fallbacks", ai: true },
  { key: "evals", title: "How quality was judged", hint: "test cases, rubric, and thresholds", ai: true },
  { key: "failures", title: "What failed", hint: "what went wrong, why, and the fix", ai: true },
  { key: "outcome", title: "Outcome", hint: "the measured result" },
  { key: "reflection", title: "What I'd change", hint: "one honest lesson" },
  { key: "proof", title: "Proof", hint: "a demo, video, or document to open" },
];

const find = (slug) => visibleCaseStudies.find((c) => c.slug === slug);

export function generateStaticParams() {
  return visibleCaseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const study = find(params.slug);
  if (!study) return {};
  return pageMetadata({ title: `${study.title}, case study`, description: study.summary, path: `/work/${study.slug}`, type: "article" });
}

function Body({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item) => (
          <li key={item.href || item}>
            {item.href ? <a href={item.href} target="_blank" rel="noopener">{item.label} ↗</a> : item}
          </li>
        ))}
      </ul>
    );
  }
  return <p>{value}</p>;
}

export default function CaseStudyPage({ params }) {
  const study = find(params.slug);
  if (!study) notFound();

  const sections = SECTIONS.filter((s) => (!s.ai || study.kind === "ai") && (study[s.key] || showDrafts));
  const strip = [
    study.result && [study.result.value, study.result.label],
    ["Role", study.role],
    study.timeframe && ["Timeframe", study.timeframe],
  ].filter(Boolean);

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.title,
          headline: `${study.title}, case study`,
          description: study.summary,
          url: `${siteUrl}/work/${study.slug}`,
          author: { "@id": `${siteUrl}/#person`, "@type": "Person", name: "Kajal Paliwal" },
          keywords: study.tools?.join(", "),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/#work" }, { name: study.title, path: `/work/${study.slug}` }])} />
      <article className="case">
        <Link href="/#work" className="case__back">← All work</Link>
        {study.draft && <p className="draft-banner">Draft: visible only in development, hidden on the live site.</p>}
        <h1 className="case__title">{study.title}</h1>
        <p className="case__summary">{study.summary}</p>

        <dl className="case__strip">
          {strip.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}
        </dl>

        {sections.map((s) => (
          <section className="case__section" key={s.key}>
            <h2>{s.title}</h2>
            {study[s.key]
              ? <Body value={study[s.key]} />
              : <p className="draft-note">Details coming: {s.hint}</p>}
          </section>
        ))}

        {study.tools?.length > 0 && <p className="case__tools">{study.tools.join(" · ")}</p>}
      </article>
    </main>
  );
}
