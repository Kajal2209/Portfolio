import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Reveal from "@/components/Reveal";
import { getAllCaseStudies, getCaseStudyBySlug, getCaseStudySlugs, formatDate } from "@/lib/posts";
import { profile } from "@/lib/data";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) return {};
  return {
    title: `${study.title} — Kajal Paliwal`,
    description: study.excerpt,
    openGraph: { title: study.title, description: study.excerpt, type: "article" },
  };
}

export default function CaseStudyPage({ params }) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) notFound();

  const all = getAllCaseStudies();
  const idx = all.findIndex((s) => s.slug === study.slug);
  const next = all[(idx + 1) % all.length];

  return (
    <main>
      <article className="article">
        <Link href="/case-studies" className="article__back" data-cursor="Back">← All case studies</Link>

        <Reveal>
          <div className="article__meta">
            {study.product && <span className="article__product">{study.product}</span>}
            <span>{formatDate(study.date)}</span>
            <span>{study.readTime}</span>
            {study.tags.map((t) => <span key={t}>#{t}</span>)}
          </div>
          <h1 className="article__title">{study.title}</h1>
        </Reveal>

        {/* amount={0} — a long article is taller than the viewport, so a
            percentage-of-self threshold would never fire and the body would
            stay at opacity 0. Trigger as soon as the top edge enters. */}
        <Reveal delay={0.1} amount={0} className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{study.content}</ReactMarkdown>
        </Reveal>

        <div className="article__foot">
          <span>— {profile.name}</span>
          {next && next.slug !== study.slug && (
            <Link href={`/case-studies/${next.slug}`} className="link-underline" data-cursor="Next" style={{ color: "var(--pink-deep)" }}>
              Next: {next.title} →
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
