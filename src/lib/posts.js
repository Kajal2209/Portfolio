import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// Two collections share this loader: content/posts (writing) and
// content/case-studies (product teardowns). Same frontmatter schema.
const dir = (collection) => path.join(CONTENT_ROOT, collection);

function slugsIn(collection) {
  const d = dir(collection);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function entryIn(collection, slug) {
  const fullPath = path.join(dir(collection), `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    tags: data.tags ?? [],
    readTime: data.readTime ?? estimateReadTime(content),
    // case studies only — the product being torn down
    product: data.product ?? "",
    content,
  };
}

function allIn(collection) {
  return slugsIn(collection)
    .map((slug) => entryIn(collection, slug))
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/* ---------- writing ---------- */
export const getPostSlugs = () => slugsIn("posts");
export const getPostBySlug = (slug) => entryIn("posts", slug);
export const getAllPosts = () => allIn("posts");

/* ---------- case studies ---------- */
export const getCaseStudySlugs = () => slugsIn("case-studies");
export const getCaseStudyBySlug = (slug) => entryIn("case-studies", slug);
export const getAllCaseStudies = () => allIn("case-studies");

function estimateReadTime(text) {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
