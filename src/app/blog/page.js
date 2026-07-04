import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata = {
  title: "Writing — Kajal Paliwal",
  description: "Notes on product management, AI product craft, discovery, and delivery by Kajal Paliwal.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="blog-hero">
        <div className="container">
          <Reveal as="p" className="section-label">The Journal</Reveal>
          <Reveal as="h1" delay={0.05}>Notes on product craft, AI, and shipping outcomes.</Reveal>
          <Reveal as="p" delay={0.1}>
            Field notes from owning AI-powered B2B SaaS — discovery, prioritization,
            experimentation, and the messy middle between strategy and a shipped release.
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <ul className="blog-list">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.05}>
              <Link href={`/blog/${post.slug}`} className="post-row" data-cursor="Read">
                <span className="post-row__date">{formatDate(post.date)}</span>
                <div>
                  <h2 className="post-row__title">{post.title}</h2>
                  <p className="post-row__excerpt">{post.excerpt}</p>
                  <div className="post-row__tags">
                    {post.tags.map((t) => <span key={t}>{t}</span>)}
                    <span>{post.readTime}</span>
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
