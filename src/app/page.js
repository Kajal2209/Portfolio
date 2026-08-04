import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Impact from "@/components/Impact";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import CaseStudies from "@/components/CaseStudies";
import Toolkit from "@/components/Toolkit";
import Credentials from "@/components/Credentials";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";

const HERO_MARQUEE = ["Product Strategy", "AI / LLM Products", "Discovery → Delivery", "Data-Informed"];

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee items={HERO_MARQUEE} star duration={30} />
      <About />
      <Impact />
      <Experience />
      <Projects />
      <CaseStudies />
      <Toolkit />
      <Credentials />
      <Writing />
      <Contact />
    </main>
  );
}
