import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section className="work" id="work">
      <div className="head">
        <Reveal as="p" className="section-label">03 — Experience</Reveal>
        <Reveal as="h2" delay={0.05}>Where I&apos;ve owned the product.</Reveal>
      </div>
      <ol className="timeline">
        {experience.map((job, i) => (
          <Reveal as="li" className="job" key={job.org} delay={i * 0.05} data-cursor>
            <div className="job__meta">
              <span className="job__when">{job.when}</span>
              <span className="job__tag">{job.tag}</span>
            </div>
            <div className="job__main">
              <h3 className="job__role">{job.role} <span>· {job.org}</span></h3>
              <p className="job__desc">{job.desc}</p>
              <ul className="job__points">
                {job.points.map((p, j) => (
                  <li key={j} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
