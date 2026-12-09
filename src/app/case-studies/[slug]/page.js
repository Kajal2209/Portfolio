import { notFound } from "next/navigation";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
  getCaseStudySlugs,
  getHeadings,
  getRelatedPosts,
  formatDate,
} from "@/lib/posts";
import { pageMetadata, siteUrl, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ArticleHero from "@/components/blog/ArticleHero";
import ArticleBody from "@/components/blog/ArticleBody";
import ReadingProgress from "@/components/blog/ReadingProgress";
import Toc from "@/components/blog/Toc";
import AuthorCard from "@/components/blog/AuthorCard";
import KeepReading from "@/components/blog/KeepReading";
import styles from "@/components/blog/Article.module.css";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) return {};
  return pageMetadata({
    title: study.title,
    description: study.excerpt,
    path: `/case-studies/${study.slug}`,
    type: "article",
    publishedTime: study.date,
    tags: study.tags,
  });
}

// Display-ready, serialisable card data (no markdown body) for client cards.
function toCard(p, hide = new Set()) {
  return {
    slug: p.slug,
    title: p.title,
    date: p.date,
    dateLabel: formatDate(p.date),
    excerpt: p.excerpt,
    tags: p.tags,
    readTime: p.readTime,
    minutes: p.minutes,
    product: p.product,
    // a tag every teardown carries ("Teardown") says nothing about why this one is related
    sharedTags: (p.sharedTags || []).filter((t) => !hide.has(t)),
  };
}

export default function CaseStudyPage({ params }) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) notFound();

  const all = getAllCaseStudies();
  const universal = new Set(
    all.length > 1 ? study.tags.filter((t) => all.every((s) => s.tags.includes(t))) : []
  );
  const position = all.findIndex((s) => s.slug === study.slug);
  const number = position >= 0 ? all.length - position : null;
  const headings = getHeadings(study.content);
  const related = getRelatedPosts(study.slug, 2, all).map((p) => toCard(p, universal));
  const path = `/case-studies/${study.slug}`;
  const url = `${siteUrl}${path}`;

  const hero = { ...toCard(study), wordsLabel: study.wordCount.toLocaleString("en-US") };

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.title,
          description: study.excerpt,
          datePublished: study.date,
          dateModified: study.date,
          author: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          publisher: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
          keywords: study.tags.join(", "),
          wordCount: study.wordCount,
          inLanguage: "en",
          ...(study.product && { about: { "@type": "SoftwareApplication", name: study.product } }),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Teardowns", path: "/case-studies" },
          { name: study.title, path },
        ])}
      />

      <ReadingProgress />

      <article className={styles.article}>
        <ArticleHero
          post={hero}
          number={number}
          backHref="/case-studies"
          backLabel="All teardowns"
          numberLabel="Teardown"
        />

        <div className={styles.band}>
          <div className={`wrap ${styles.layout}`}>
            <div className={styles.toc}>
              <Toc headings={headings} />
            </div>
            <div className={styles.body}>
              <ArticleBody content={study.content} />
              <div className={styles.end}>
                <p className={styles.endMark} aria-hidden="true">
                  <span /> End of teardown <span />
                </p>
                <AuthorCard />
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className={styles.more}>
        <div className="wrap">
          <KeepReading
            posts={related}
            basePath="/case-studies"
            ctaLabel="Read teardown"
            allHref="/case-studies"
            allLabel="All teardowns"
            fallbackLabel="More teardowns"
          />
        </div>
      </div>
    </main>
  );
}
