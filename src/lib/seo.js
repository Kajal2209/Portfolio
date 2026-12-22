// Shared SEO helpers: canonical URLs, Open Graph, Twitter cards and JSON-LD data.
import { profile } from "@/lib/data";

export const siteUrl = profile.site;
export const siteName = "Kajal Paliwal";
export const defaultTitle = "Kajal Paliwal · AI-native Product Manager (LLM features, evals, agents)";
export const defaultDescription =
  "Kajal Paliwal is an AI-native Product Manager in Bangalore with 3 years in AI products. She shipped BrewVoice, a voice AI screening agent used on 5,000+ candidates in 12+ languages, behind a 200+ case eval gate.";

export function pageMetadata({ title, description, path = "/", type = "website", publishedTime, modifiedTime, tags, image } = {}) {
  const url = new URL(path, siteUrl).toString();
  const fullTitle = title ? `${title} · ${siteName}` : defaultTitle;
  const desc = description || defaultDescription;
  const images = [{ url: image || "/opengraph-image.png", width: 1200, height: 630, alt: image ? fullTitle : "Kajal Paliwal, AI-native Product Manager" }];
  return {
    title: title ? { absolute: fullTitle } : { absolute: defaultTitle },
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName,
      type,
      locale: "en_IN",
      ...(images && { images }),
      ...(type === "article" && {
        publishedTime,
        modifiedTime: modifiedTime || publishedTime,
        authors: [siteUrl],
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  jobTitle: "AI Product Manager",
  description: defaultDescription,
  worksFor: { "@type": "Organization", name: profile.employer },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Poornima Group of Institutions, Jaipur" },
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  knowsAbout: [
    "AI product management",
    "LLM evaluation",
    "AI agents",
    "Tool calling",
    "Voice AI",
    "Prompt engineering",
    "Model Context Protocol",
    "Customer discovery",
    "A/B testing",
    "Roadmapping",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  description: defaultDescription,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#person` },
};

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, siteUrl).toString(),
    })),
  };
}
