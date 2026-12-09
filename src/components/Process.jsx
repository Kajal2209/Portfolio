"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import SectionHead from "./SectionHead";
import { process } from "@/lib/data";
import { useCalm } from "./kit/useCalm";
import s from "./Process.module.css";

// Tiny looping glyphs, one per step. Pure SVG + CSS keyframes (transform only).
function Glyph({ index }) {
  const common = {
    className: s.glyph, width: 44, height: 44, viewBox: "0 0 44 44", "aria-hidden": true,
    fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
  };
  if (index === 0) {
    // Discover: a magnifier scanning across a row of data points.
    return (
      <svg {...common}>
        <g className={s.dots} strokeWidth="0" fill="currentColor" opacity="0.55">
          <circle cx="8" cy="30" r="2" /><circle cx="17" cy="30" r="2" /><circle cx="26" cy="30" r="2" /><circle cx="35" cy="30" r="2" />
        </g>
        <g className={s.scan}>
          <circle cx="14" cy="22" r="7" />
          <path d="M19 27l5 5" />
        </g>
      </svg>
    );
  }
  if (index === 1) {
    // Define: a document whose lines write themselves in.
    return (
      <svg {...common}>
        <path d="M11 5h16l7 7v27H11z" />
        <path d="M27 5v7h7" />
        <path className={`${s.line} ${s.l1}`} d="M16 20h13" />
        <path className={`${s.line} ${s.l2}`} d="M16 26h13" />
        <path className={`${s.line} ${s.l3}`} d="M16 32h8" />
      </svg>
    );
  }
  if (index === 2) {
    // Deliver: a sprint loop with a gear turning inside it.
    return (
      <svg {...common}>
        <g className={s.gear}>
          <circle cx="22" cy="22" r="6" />
          <circle cx="22" cy="22" r="10" strokeWidth="4" strokeDasharray="3.2 4.65" />
        </g>
        <path className={s.sprint} d="M38 16a17 17 0 0 0-30-3M6 28a17 17 0 0 0 30 3M8 7v6h6M36 37v-6h-6" strokeWidth="1.6" />
      </svg>
    );
  }
  // Measure: bars rising on a chart.
  return (
    <svg {...common}>
      <path d="M6 6v32h32" />
      <path className={`${s.bar} ${s.b1}`} d="M14 34V24" strokeWidth="4" />
      <path className={`${s.bar} ${s.b2}`} d="M22 34V17" strokeWidth="4" />
      <path className={`${s.bar} ${s.b3}`} d="M30 34V10" strokeWidth="4" />
    </svg>
  );
}

export default function Process() {
  const trackRef = useRef(null);
  const railRef = useRef(null);
  const nodeRefs = useRef([]);
  const stops = useRef([]);
  const [lit, setLit] = useState(0);
  const calm = useCalm();

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 80%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Where each node sits along the rail (0..1). Works for both the horizontal
  // desktop rail and the vertical mobile one, so "lit" always matches the line.
  useEffect(() => {
    const measure = () => {
      const rail = railRef.current;
      if (!rail) return;
      const r = rail.getBoundingClientRect();
      const horizontal = r.width >= r.height;
      stops.current = nodeRefs.current.map((n) => {
        if (!n) return 1;
        const b = n.getBoundingClientRect();
        const f = horizontal
          ? (b.left + b.width / 2 - r.left) / r.width
          : (b.top + b.height / 2 - r.top) / r.height;
        return Math.min(1, Math.max(0, f));
      });
      update(calm ? scrollYProgress.get() : smooth.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calm]);

  function update(v) {
    if (railRef.current) railRef.current.style.setProperty("--p", v.toFixed(4));
    const count = v > 0.002 ? stops.current.filter((f) => v >= f - 0.01).length : 0;
    setLit((prev) => (prev === count ? prev : count));
  }

  // Reduced/paused motion follows the raw scroll position (no spring overshoot).
  useMotionValueEvent(smooth, "change", (v) => { if (!calm) update(v); });
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (calm) update(v); });

  return (
    <section id="process" className={s.process}>
      <div className="wrap">
        <SectionHead eyebrow="03 · How I work" title="Discover → Measure">
          The same four steps on every feature, from the first customer conversation to the read-out
          that decides what ships next.
        </SectionHead>

        <div className={s.track} ref={trackRef}>
          <span className={s.rail} ref={railRef} aria-hidden="true">
            <span className={s.fill} />
          </span>
          <ol className={s.steps}>
          {process.map((step, i) => {
            const num = String(i + 1).padStart(2, "0");
            const on = i < lit;
            return (
              <li key={step.title} className={s.step} data-lit={on}>
                <span className={s.node} ref={(el) => { nodeRefs.current[i] = el; }} aria-hidden="true" />
                <div className={s.numeral} aria-hidden="true">
                  <span className={s.outline}>{num}</span>
                  <span className={s.solid}>{num}</span>
                </div>
                <Glyph index={i} />
                <h3 className={s.title}>
                  <span className="sr-only">Step {i + 1}: </span>{step.title}
                </h3>
                <p className={s.desc}>{step.desc}</p>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
