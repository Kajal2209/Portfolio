import Reveal from "./Reveal";
import Counter from "./Counter";
import { credentials } from "@/lib/data";

const { headline, learningPath, tracks, other } = credentials;

export default function Credentials() {
  return (
    <section className="creds" id="credentials">
      <div className="head">
        <Reveal as="p" className="section-label">07 — Certifications &amp; Credentials</Reveal>
        <Reveal as="h2" delay={0.05}>Depth, verified.</Reveal>
      </div>

      <Reveal className="creds__headline" delay={0.08}>
        <div className="creds__figure">
          <span className="creds__num"><Counter to={headline.courses} /></span>
          <span className="creds__cap">{headline.issuer} courses completed</span>
        </div>
        <div className="creds__figure">
          <span className="creds__num"><Counter to={headline.certificates} /></span>
          <span className="creds__cap">Certificates issued</span>
        </div>
        <div className="creds__figure">
          <span className="creds__num"><Counter to={headline.tracks} /></span>
          <span className="creds__cap">Tracks, {headline.period}</span>
        </div>
        <p className="creds__path">
          {learningPath.title}
          <em>{learningPath.detail}</em>
        </p>
      </Reveal>

      <div className="creds__grid">
        {[...tracks, other].map((track, i) => (
          <Reveal className="track" key={track.title} delay={(i % 2) * 0.06}>
            <header className="track__head">
              <h3>{track.title}</h3>
              <span className="track__count">{track.items.length}</span>
            </header>
            <p className="track__blurb">{track.blurb}</p>
            <ul className="certs certs--dense">
              {track.items.map((item) => (
                <li key={item.name}>
                  {item.name}
                  {item.note && <b>{item.note}</b>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" className="creds__note" delay={0.1}>
        Anthropic Academy issues course-completion certificates, not proctored exams.
        Listed here because the coursework — agents, MCP, evaluation, deployment — is the
        substance behind the AI product work above.
      </Reveal>
    </section>
  );
}
