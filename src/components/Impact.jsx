import Reveal from "./Reveal";
import Counter from "./Counter";
import { impact } from "@/lib/data";

export default function Impact() {
  return (
    <section className="impact" id="impact">
      <div className="head">
        <Reveal as="p" className="section-label">02 — Impact</Reveal>
        <Reveal as="h2" delay={0.05}>Outcomes, not output.</Reveal>
      </div>
      <div className="impact__grid">
        {impact.map((s, i) => (
          <Reveal className="stat" key={s.label} delay={i * 0.06} data-cursor>
            <span className="stat__num">
              <Counter to={s.num} suffix={s.suffix} />
            </span>
            <p className="stat__label">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
