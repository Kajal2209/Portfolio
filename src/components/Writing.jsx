import Link from "next/link";
import Reveal from "./Reveal";
import { getAllPosts, formatDate } from "@/lib/posts";

export default function Writing() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="writing" id="writing">
      <div className="head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <Reveal as="p" className="section-label">06 — Writing</Reveal>
          <Reveal as="h2" className="section-title" delay={0.05}>Notes on product craft.</Reveal>
        </div>
        <Reveal delay={0.1}>
          <Link href="/blog" className="link-underline" data-cursor="All posts" style={{ fontFamily: "var(--mono)", color: "var(--pink-deep)" }}>
            All posts →
          </Link>
        </Reveal>
      </div>

      <ul className="blog-list">
        {posts.map((post, i) => (
          <Reveal as="li" key={post.slug} delay={i * 0.06}>
            <Link href={`/blog/${post.slug}`} className="post-row" data-cursor="Read">
              <span className="post-row__date">{formatDate(post.date)}</span>
              <div>
                <h3 className="post-row__title">{post.title}</h3>
                <p className="post-row__excerpt">{post.excerpt}</p>
                <div className="post-row__tags">
                  {post.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
              <span className="post-row__arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
