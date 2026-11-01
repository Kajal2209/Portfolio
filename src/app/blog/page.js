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
        <div className="wrap">
          <h1 className="section-title">Writing</h1>
          <p>Notes on discovery, prioritization, experimentation, and getting products shipped.</p>
        </div>
      </section>

      <section className="blog-body">
        <ul className="blog-list wrap">
          {posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="post-row">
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
