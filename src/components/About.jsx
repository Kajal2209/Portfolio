import Link from "next/link";
import Reveal from "./Reveal";
import { aboutStats } from "@/lib/data";
import { Icon } from "./Icons";

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap about">
        <Reveal className="about__text">
          <p className="badge">About me</p>
          <h2 className="title">I&apos;m moving products from idea to impact, now with AI</h2>
          <p>
            Close to three years in product, from an AI writing SaaS to an AI hiring
            platform. I lead squads across engineering, design, and go-to-market, and use
            a computer science background to pressure-test feasibility and trade-offs.
          </p>
          <Link href="/#experience" className="btn btn--ghost">
            See my experience <Icon name="user" size={18} />
          </Link>
        </Reveal>
        <dl className="stats">
          {aboutStats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 0.06}>
              <span className="stat__icon"><Icon name={s.icon} size={22} /></span>
              <div>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
