import { getAllCaseStudies, getAllTags, formatDate } from "@/lib/posts";
import { pageMetadata, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import BlogHeader from "@/components/blog/BlogHeader";
import NotesExplorer from "@/components/blog/NotesExplorer";
import BlogOutro from "@/components/blog/BlogOutro";
import styles from "@/components/blog/BlogIndex.module.css";

export const metadata = pageMetadata({
  title: "Product teardowns",
  description:
    "Product teardowns by Kajal Paliwal: Cursor, Duolingo, Notion AI and Spotify Discover Weekly, each taken apart through the bet, the job, the metric that matters, three decisions, where it is fragile and what she would ship next.",
  path: "/case-studies",
});

const INTRO =
  "Products I didn't build, taken apart. Each follows the same frame: the bet, the job, the metric that " +
  "matters, three decisions, where it's fragile, and what I'd ship next. Facts are sourced and dated; the " +
  "arguments are mine.";

export default function CaseStudyIndex() {
  const studies = getAllCaseStudies();
  const tags = getAllTags(studies);

  // Only serialisable, display-ready fields cross into the client explorer.
  const cards = studies.map(({ slug, title, date, excerpt, tags: t, readTime, minutes, product }) => ({
    slug,
    title,
    date,
    dateLabel: formatDate(date),
    excerpt,
    tags: t,
    readTime,
    minutes,
    product,
  }));

  const stats = {
    count: studies.length,
    minutes: studies.reduce((sum, s) => sum + s.minutes, 0),
    topics: tags.filter((t) => t.count < studies.length || studies.length < 2).length, // "Teardown" is on all of them
    latest: studies[0]?.date || "",
    latestLabel: studies[0] ? formatDate(studies[0].date) : "",
  };

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Product teardowns by Kajal Paliwal",
          url: `${siteUrl}/case-studies`,
          author: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: studies.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${siteUrl}/case-studies/${s.slug}`,
              name: s.title,
            })),
          },
        }}
      />

      <BlogHeader
        stats={stats}
        id="teardowns-title"
        eyebrow="Teardowns · Other people's products, taken apart"
        titleTop="Tear"
        titleBottom="downs"
        intro={INTRO}
        topics={studies.map((s) => s.product).filter(Boolean).concat(["The bet", "The metric", "Three decisions", "What I'd ship"])}
        countLabel="Teardowns"
        latestPrefix="Last teardown"
      />

      <section className={styles.notes} aria-label="All teardowns">
        <div className="wrap">
          <NotesExplorer
            posts={cards}
            tags={tags}
            basePath="/case-studies"
            ctaLabel="Read teardown"
            singular="teardown"
            plural="teardowns"
          />
        </div>
      </section>

      <BlogOutro
        heading="Taken apart, then built"
        text="See the AI product work I have shipped, with the evidence linked, or read the field notes on evals, discovery and shipping. Or tell me what you are building."
        links={[
          { href: "/#work", label: "See the work", primary: true },
          { href: "/blog", label: "Read the notes" },
          { href: "/#contact", label: "Get in touch" },
        ]}
      />
    </main>
  );
}
