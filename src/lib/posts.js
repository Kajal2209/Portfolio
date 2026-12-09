import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// Two collections share this loader: content/posts (notes) and
// content/case-studies (product teardowns). Same frontmatter, plus `product`.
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
  const words = countWords(content);
  const readTime = data.readTime ?? `${Math.max(1, Math.round(words / 200))} min read`;
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    tags: data.tags ?? [],
    product: data.product ?? "",
    readTime,
    minutes: parseMinutes(readTime, words),
    wordCount: words,
    content,
  };
}

function allIn(collection) {
  return slugsIn(collection)
    .map((slug) => entryIn(collection, slug))
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/* ---------- notes ---------- */
export const getPostSlugs = () => slugsIn("posts");
export const getPostBySlug = (slug) => entryIn("posts", slug);
export const getAllPosts = () => allIn("posts");

/* ---------- case studies (teardowns) ---------- */
export const getCaseStudySlugs = () => slugsIn("case-studies");
export const getCaseStudyBySlug = (slug) => entryIn("case-studies", slug);
export const getAllCaseStudies = () => allIn("case-studies");

// Words in the markdown body, ignoring fenced code and markdown punctuation.
export function countWords(text = "") {
  const plain = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ")
    .trim();
  return plain ? plain.split(/\s+/).length : 0;
}

function parseMinutes(readTime, words) {
  const n = parseInt(String(readTime), 10);
  return Number.isFinite(n) && n > 0 ? n : Math.max(1, Math.round(words / 200));
}

// URL-safe id for a heading. Used by the TOC and by the rendered h2/h3, so both must agree.
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";
}

// Returns slug(text) and de-duplicates repeats in call order ("x", "x-2", ...).
export function createSlugger() {
  const seen = new Map();
  return (text) => {
    const base = slugify(text);
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };
}

// Inline markdown to plain text, close to what react-markdown renders as heading text.
function stripInline(md) {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\s+#+\s*$/, "")
    .trim();
}

/**
 * ATX headings (## and ###) in document order, skipping fenced code.
 * Ids are produced with one slugger across h2 and h3, in the same order the
 * article renderer meets them, so the ids line up.
 */
export function getHeadings(content = "") {
  const slug = createSlugger();
  const out = [];
  let fenced = false;
  for (const line of content.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const text = stripInline(m[2]);
    out.push({ depth: m[1].length, text, id: slug(text) });
  }
  return out;
}

// Every tag with how many posts use it, most used first, then alphabetical.
export function getAllTags(posts = getAllPosts()) {
  const counts = new Map();
  for (const p of posts) for (const t of p.tags) counts.set(t, (counts.get(t) || 0) + 1);
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

// Up to `limit` other posts, ranked by shared tags, then newest. Falls back to newest others.
export function getRelatedPosts(slug, limit = 2, all = getAllPosts()) {
  const current = all.find((p) => p.slug === slug);
  const tags = new Set(current?.tags || []);
  return all
    .filter((p) => p.slug !== slug)
    .map((p, i) => ({ p, i, score: p.tags.filter((t) => tags.has(t)).length }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map(({ p, score }) => ({ ...p, sharedTags: p.tags.filter((t) => tags.has(t)), score }));
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  // Dates in front matter are calendar days: format in UTC so no timezone shifts them.
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}
