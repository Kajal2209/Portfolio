import Image from "next/image";
import Link from "next/link";
import { profile, showDrafts, tools } from "@/lib/data";
import { BrandIcon, Icon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="badge">Product Manager · AI products</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span className="accent">Kajal</span>
            <span className="hero__sub">I build AI products people trust.</span>
          </h1>
          <p className="hero__lede">
            I turn ambiguous business goals into shipped AI products, from discovery and
            PRDs to launch and iteration, with an engineering foundation and a focus on
            measurable outcomes.
          </p>
          <div className="hero__ctas">
            <Link href="/#projects" className="btn btn--primary">
              View my work <Icon name="arrow" size={18} />
            </Link>
            {profile.resume ? (
              <a href={profile.resume} className="btn btn--ghost" download>
                Download CV <Icon name="download" size={18} />
              </a>
            ) : (
              <a href={profile.linkedin} className="btn btn--ghost" target="_blank" rel="noopener">
                LinkedIn <Icon name="arrow" size={18} />
              </a>
            )}
          </div>

          <p className="eyebrow hero__tools-label">Tools I work with</p>
          <ul className="hero__tools">
            {tools.map((t) => (
              <li key={t.name} title={t.name}>
                <BrandIcon icon={t.icon} />
                <span className="sr-only">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <span className="hero__circle" aria-hidden="true" />
          <span className="hero__dots" aria-hidden="true" />
          <svg className="hero__doodle" viewBox="0 0 60 90" aria-hidden="true">
            <path d="M48 6C30 14 18 30 26 44c6 10 18 4 12-6-6-9-24 2-26 20-1 9 2 18 8 24M20 82l0-12M20 82l10-6" />
          </svg>
          <div className="hero__photo">
            {profile.photo ? (
              <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={1254} height={1254} sizes="(max-width: 860px) 380px, 500px" priority />
            ) : (
              <div className="hero__placeholder" role="img" aria-label={`Portrait of ${profile.name}`}>
                <span>KP</span>
                {showDrafts && <small>Photo coming</small>}
              </div>
            )}
          </div>
          <figure className="code-card" aria-label="Product profile">
            <figcaption><span>&lt;/&gt; product.json</span><i aria-hidden="true" /></figcaption>
            <pre>
              <code>
                <span className="k">const</span> pm = {"{\n"}
                {"  "}name: <span className="s">&quot;Kajal&quot;</span>,{"\n"}
                {"  "}focus: [<span className="s">&quot;AI products&quot;</span>,{"\n"}
                {"          "}<span className="s">&quot;B2B SaaS&quot;</span>],{"\n"}
                {"  "}ships: <span className="s">&quot;discovery → launch&quot;</span>{"\n"}
                {"}"};
              </code>
            </pre>
          </figure>
        </div>
      </div>
    </section>
  );
}
