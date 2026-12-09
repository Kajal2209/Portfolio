import { getAllPosts, getAllTags, formatDate } from "@/lib/posts";
import { pageMetadata, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import BlogHeader from "@/components/blog/BlogHeader";
import NotesExplorer from "@/components/blog/NotesExplorer";
import BlogOutro from "@/components/blog/BlogOutro";
import styles from "@/components/blog/BlogIndex.module.css";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Field notes by Kajal Paliwal, Product Manager for AI products: AI evals, voice AI, product discovery, experimentation, requirements and shipping, written from hands-on product work.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getAllPosts();
  const tags = getAllTags(posts);

  // Only serialisable, display-ready fields cross into the client explorer.
  const cards = posts.map(({ slug, title, date, excerpt, tags: t, readTime, minutes }) => ({
    slug,
    title,
    date,
    dateLabel: formatDate(date),
    excerpt,
    tags: t,
    readTime,
    minutes,
  }));

  const stats = {
    count: posts.length,
    minutes: posts.reduce((sum, p) => sum + p.minutes, 0),
    topics: tags.length,
    latest: posts[0]?.date || "",
    latestLabel: posts[0] ? formatDate(posts[0].date) : "",
  };

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Field notes by Kajal Paliwal",
          url: `${siteUrl}/blog`,
          author: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${siteUrl}/blog/${p.slug}`,
            datePublished: p.date,
          })),
        }}
      />

      <BlogHeader stats={stats} />

      <section className={styles.notes} aria-label="All notes">
        <div className="wrap">
          <NotesExplorer posts={cards} tags={tags} />
        </div>
      </section>

      <BlogOutro />
    </main>
  );
}
