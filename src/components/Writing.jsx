import Link from "next/link";
import Reveal from "./Reveal";
import { getAllPosts, formatDate } from "@/lib/posts";

export default function Writing() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="writing">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="h2" className="section-title">Writing</Reveal>
          <Link href="/blog" className="more">All posts →</Link>
        </div>
        <ul className="blog-list">
          {posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="post-row">
                <span className="post-row__date">{formatDate(post.date)}</span>
                <div>
                  <h3 className="post-row__title">{post.title}</h3>
                  <p className="post-row__excerpt">{post.excerpt}</p>
                </div>
                <span className="post-row__arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
