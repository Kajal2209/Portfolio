import Reveal from "./Reveal";
import { method } from "@/lib/data";

const PANELS = [
  { key: "behavior", title: "Behavior spec" },
  { key: "rubric", title: "Eval rubric" },
  { key: "fallback", title: "Fallback rules" },
];

export default function Method() {
  return (
    <section className="method" id="method">
      <div className="wrap">
        <Reveal as="h2" className="section-title">How I build AI products</Reveal>
        <Reveal as="p" className="method__lede">
          With AI, I define what good looks like before the build starts, then decide
          what happens when the model gets it wrong.
        </Reveal>
        <p className="label method__note">Illustrative example: an AI resume summary</p>
        <div className="method__grid">
          {PANELS.map((panel) => (
            <Reveal key={panel.key} className="method__panel">
              <h3>{panel.title}</h3>
              <dl>
                {method[panel.key].map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
