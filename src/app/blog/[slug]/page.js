import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getPostSlugs, getHeadings, getRelatedPosts, formatDate } from "@/lib/posts";
import { pageMetadata, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ArticleHero from "@/components/blog/ArticleHero";
import ArticleBody from "@/components/blog/ArticleBody";
import ReadingProgress from "@/components/blog/ReadingProgress";
import Toc from "@/components/blog/Toc";
import AuthorCard from "@/components/blog/AuthorCard";
import KeepReading from "@/components/blog/KeepReading";
import styles from "@/components/blog/Article.module.css";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    tags: post.tags,
  });
}

// Display-ready, serialisable card data (no markdown body) for client cards.
function toCard(p) {
  return {
    slug: p.slug,
    title: p.title,
    date: p.date,
    dateLabel: formatDate(p.date),
    excerpt: p.excerpt,
    tags: p.tags,
    readTime: p.readTime,
    minutes: p.minutes,
    sharedTags: p.sharedTags || [],
  };
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const all = getAllPosts();
  const position = all.findIndex((p) => p.slug === post.slug);
  const number = position >= 0 ? all.length - position : null;
  const headings = getHeadings(post.content);
  const related = getRelatedPosts(post.slug, 2).map(toCard);
  const url = `${siteUrl}/blog/${post.slug}`;

  const hero = {
    ...toCard(post),
    wordsLabel: post.wordCount.toLocaleString("en-US"),
  };

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          author: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          publisher: { "@type": "Person", name: "Kajal Paliwal", url: siteUrl },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
          keywords: post.tags.join(", "),
          wordCount: post.wordCount,
          inLanguage: "en",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Writing", item: `${siteUrl}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        }}
      />

      <ReadingProgress />

      <article className={styles.article}>
        <ArticleHero post={hero} number={number} />

        <div className={styles.band}>
          <div className={`wrap ${styles.layout}`}>
            <div className={styles.toc}>
              <Toc headings={headings} />
            </div>
            <div className={styles.body}>
              <ArticleBody content={post.content} />
              <div className={styles.end}>
                <p className={styles.endMark} aria-hidden="true">
                  <span /> End of note <span />
                </p>
                <AuthorCard />
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className={styles.more}>
        <div className="wrap">
          <KeepReading posts={related} />
        </div>
      </div>
    </main>
  );
}
