import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__grid">
        <Reveal as="p" className="section-label">01 — Profile</Reveal>
        <div className="about__body">
          <Reveal as="p" className="about__big">
            Nearly two years owning AI-powered B2B SaaS end to end. I lead
            cross-functional squads across engineering, design, and
            go-to-market — and use a technical background to pressure-test
            feasibility and make informed trade-offs.
          </Reveal>
          <div className="about__cols">
            <Reveal delay={0.05}>
              <h3>How I work</h3>
              <p>Data-informed prioritization. Customer research paired with product analytics. Clear PRDs as a single source of truth, and delivery that stays predictable.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <h3>What I build</h3>
              <p>Agentic workflows, tool integration over MCP, subagent orchestration, retrieval and context design, model evaluation &amp; guardrails — the product layer that decides what the model owns and where the human stays in the loop.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
