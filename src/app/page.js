import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { visibleCaseStudies } from "@/lib/data";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";
import { getPostBySlug, getCaseStudyBySlug } from "@/lib/posts";

// Writing that shows AI product judgment, linked under "Selected work".
// Teardowns are of other companies' products and are labelled that way.
function aiReading() {
  const pick = (entry, base, kind) =>
    entry && { href: `${base}/${entry.slug}`, kind, title: entry.title, excerpt: entry.excerpt };
  return [
    pick(getPostBySlug("no-ai-feature-ships-below-the-bar"), "/blog", "Essay · AI evals"),
    pick(getCaseStudyBySlug("notion-ai-packaging"), "/case-studies", "Teardown · Notion AI"),
    pick(getCaseStudyBySlug("cursor-fastest-growing-saas"), "/case-studies", "Teardown · Cursor"),
  ].filter(Boolean);
}

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={personJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <Hero />
      <Services />
      <Projects items={visibleCaseStudies} reading={aiReading()} />
      <Process />
      <Experience />
      <About />
      <Contact />
    </main>
  );
}
