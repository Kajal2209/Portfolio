import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Reveal from "@/components/Reveal";
import { getAllPosts, getPostBySlug, getPostSlugs, formatDate } from "@/lib/posts";
import { profile } from "@/lib/data";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Kajal Paliwal`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === post.slug);
  const next = all[(idx + 1) % all.length];

  return (
    <main>
      <article className="article">
        <Link href="/blog" className="article__back" data-cursor="Back">← All writing</Link>

        <Reveal>
          <div className="article__meta">
            <span>{formatDate(post.date)}</span>
            <span>{post.readTime}</span>
            {post.tags.map((t) => <span key={t}>#{t}</span>)}
          </div>
          <h1 className="article__title">{post.title}</h1>
        </Reveal>

        {/* amount={0} — see case-studies/[slug]: tall articles never reach a
            percentage-of-self visibility threshold. */}
        <Reveal delay={0.1} amount={0} className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </Reveal>

        <div className="article__foot">
          <span>— {profile.name}</span>
          {next && next.slug !== post.slug && (
            <Link href={`/blog/${next.slug}`} className="link-underline" data-cursor="Next" style={{ color: "var(--pink-deep)" }}>
              Next: {next.title} →
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
