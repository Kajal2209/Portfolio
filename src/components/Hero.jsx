import Link from "next/link";
import { profile, visibleEvalRows } from "@/lib/data";

// The rows run with CSS only (see .eval in globals.css), so the final state is in the HTML.
export default function Hero() {
  const total = visibleEvalRows.length;

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="hero__who">
          <span className="hero__avatar" role="img" aria-label={`Portrait of ${profile.name}`} />
          <span><b>{profile.name}</b><br />{profile.role}, {profile.tagline}</span>
        </p>

        <h1 className="hero__title">I ship AI products, and I can show how I know they work.</h1>

        <p className="hero__lede">
          Product Manager at SkillBrew.AI, an AI hiring platform. Computer science
          degree with an AI specialization. I started on the engineering side.
        </p>

        <div className="eval" style={{ "--rows": total }}>
          <div className="eval__head">
            <span>eval run · kajal-paliwal</span>
            <span className="eval__score">{total}/{total} passed</span>
          </div>
          <ol className="eval__rows">
            {visibleEvalRows.map((row, i) => (
              <li key={row.slug} style={{ "--i": i }}>
                <Link href={`/work/${row.slug}`} className="eval__row">
                  <span className="eval__status" aria-label="Passed">
                    <span className="eval__running" aria-hidden="true">running</span>
                    <span className="eval__pass" aria-hidden="true">PASS</span>
                  </span>
                  <span className="eval__test">{row.test}</span>
                  <span className="eval__evidence">{row.evidence}</span>
                  <span className="eval__arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
