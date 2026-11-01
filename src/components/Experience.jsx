import Reveal from "./Reveal";
import { certs, experience, tools } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal as="h2" className="section-title">Experience</Reveal>
        <ol className="timeline">
          {experience.map((job) => (
            <Reveal as="li" className="job" key={job.org}>
              <div className="job__meta">
                <span>{job.when}</span>
                <span>{job.tag}</span>
              </div>
              <div>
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
        <dl className="facts">
          <div><dt>Education</dt><dd>B.Tech, Computer Science (AI Specialization), CGPA 9.4 / 10.0</dd></div>
          <div><dt>Tools</dt><dd>{tools.join(" · ")}</dd></div>
          <div><dt>Certifications and community</dt><dd>{certs.join(" · ")}</dd></div>
        </dl>
      </div>
    </section>
  );
}
