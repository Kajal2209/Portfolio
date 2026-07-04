import Reveal from "./Reveal";
import Marquee from "./Marquee";
import { skills, tools, certs } from "@/lib/data";

export default function Toolkit() {
  return (
    <section className="toolkit" id="toolkit">
      <div className="head">
        <Reveal as="p" className="section-label">05 — Toolkit</Reveal>
        <Reveal as="h2" delay={0.05}>The craft behind the outcomes.</Reveal>
      </div>

      <div className="toolkit__grid">
        {skills.map((s, i) => (
          <Reveal className="skillset" key={s.title} delay={(i % 3) * 0.06}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </Reveal>
        ))}
      </div>

      <div style={{ margin: "3rem 0" }}>
        <Marquee items={tools} duration={22} />
      </div>

      <Reveal className="certs">
        <p className="certs__label">Certifications &amp; Community</p>
        <ul>
          {certs.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
