"use client";

import { useId, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import SectionHead from "./SectionHead";
import { experience } from "@/lib/data";
import { useCalm } from "./kit/useCalm";
import s from "./Experience.module.css";

// Newest first, matching the data order; the rail reads 2026 at the top down to 2024.
const JOBS = experience;
const YEARS = ["2026", "2025", "2024"];

function JobCard({ job, open, onToggle }) {
  const id = useId();
  const panelId = `${id}-panel`;
  return (
    <article className={s.card} data-open={open}>
      <span className={s.glow} aria-hidden="true"><span className={s.sweep} /></span>

      <div className={s.meta}>
        <span className={s.when}>{job.when}</span>
        <span className={s.tag}>{job.tag}</span>
      </div>

      <h3 className={s.head}>
        <button
          type="button"
          className={s.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className={s.org}>{job.org}</span>
          <span className={s.role}>{job.role}</span>
          <span className={s.plus} aria-hidden="true" />
        </button>
      </h3>

      <p className={s.desc}>{job.desc}</p>

      <div className={s.panel} id={panelId} data-open={open}>
        <div className={s.panelInner}>
          <ul className={s.points}>
            {job.points.length > 0 && job.points.map((p, i) => (
              // Static, trusted copy from data.js containing only <strong>/<em>.
              <li key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const listRef = useRef(null);
  const railRef = useRef(null);
  const [open, setOpen] = useState(() => JOBS.map((_, i) => i === 0));
  const [active, setActive] = useState(0);
  const calm = useCalm();

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 65%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  const update = (v) => {
    if (railRef.current) railRef.current.style.setProperty("--p", v.toFixed(4));
    const idx = Math.min(YEARS.length - 1, Math.max(0, Math.round(v * (YEARS.length - 1))));
    setActive((prev) => (prev === idx ? prev : idx));
  };
  useMotionValueEvent(smooth, "change", (v) => { if (!calm) update(v); });
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (calm) update(v); });

  const toggle = (i) => setOpen((prev) => prev.map((o, j) => (j === i ? !o : o)));

  return (
    <section id="experience" className={s.experience}>
      <div className="wrap">
        <SectionHead eyebrow="04 · Experience" title="From code to AI products">
          Started as a frontend developer at AutoText AI, promoted to PM in four months, then owned the AI evaluation roadmap at SkillBrew.AI.
        </SectionHead>

        <div className={s.layout}>
          <aside className={s.railCol} aria-hidden="true">
            <div className={s.rail} ref={railRef}>
              <span className={s.line}><span className={s.lineFill} /></span>
              <span className={s.mover}><span className={s.dot} /></span>
              <ol className={s.years}>
                {YEARS.map((y, i) => (
                  <li key={y} className={s.year} data-passed={i <= active} data-active={i === active}>
                    {y}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className={s.list} ref={listRef}>
            {JOBS.map((job, i) => (
              <JobCard key={job.org} job={job} open={open[i]} onToggle={() => toggle(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
