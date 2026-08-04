import Reveal from "./Reveal";
import Marquee from "./Marquee";
import { skills, tools } from "@/lib/data";

export default function Toolkit() {
  return (
    <section className="toolkit" id="toolkit">
      <div className="head">
        <Reveal as="p" className="section-label">06 — Toolkit</Reveal>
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

      <div style={{ marginTop: "3rem" }}>
        <Marquee items={tools} duration={22} />
      </div>
    </section>
  );
}
