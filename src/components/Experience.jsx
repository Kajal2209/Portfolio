import Reveal from "./Reveal";
import { certs, experience } from "@/lib/data";

export default function Experience() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Experience</p>
          <h2 className="title">Where I&apos;ve owned the product</h2>
        </header>
        <ol className="timeline">
          {experience.map((job) => (
            <Reveal as="li" className="job" key={job.org}>
              <div className="job__meta">
                <span className="job__when">{job.when}</span>
                <span className="chip">{job.tag}</span>
              </div>
              <div className="job__card">
                <h3>{job.role} <span>· {job.org}</span></h3>
                <p>{job.desc}</p>
                <ul>
                  {job.points.map((p, j) => (
                    <li key={j} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="edu">
          <p><b>B.Tech, Computer Science (AI Specialization)</b> · CGPA 9.4 / 10.0</p>
          <ul>{certs.map((c) => <li key={c} className="chip">{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
