import { visibleCaseStudies } from "@/lib/data";
import { getAllPosts, getAllCaseStudies } from "@/lib/posts";
import { siteUrl } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();
  const posts = getAllPosts();
  const latestPost = posts[0]?.date ? new Date(posts[0].date) : now;
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    ...visibleCaseStudies.map((c) => ({
      url: `${siteUrl}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    { url: `${siteUrl}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...getAllCaseStudies().map((p) => ({
      url: `${siteUrl}/case-studies/${p.slug}`,
      lastModified: p.date ? new Date(p.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: p.date ? new Date(p.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];
}
