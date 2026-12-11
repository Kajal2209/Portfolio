"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import BentoTile from "./BentoTile";
import SlotNumber from "./SlotNumber";
import { Icon } from "../Icons";
import s from "./ProjectTile.module.css";

const EASE = [0.76, 0, 0.24, 1];

// "+32%" style lifts get a control-vs-variant bar pair. Bars are relative (1 : 1 + lift),
// so nothing beyond the real lift is implied.
function liftOf(value) {
  const m = /^\+(\d+(?:\.\d+)?)%$/.exec(value || "");
  return m ? Number(m[1]) : null;
}

/**
 * One case-study tile. Reveals with a clip-path curtain (staggered by `index`), then the
 * result number rolls in; hovering rolls it again. The title link is stretched over the
 * whole tile, so each tile is exactly one link.
 */
export default function ProjectTile({ item, index = 0, variant = "result", tone = "wine", className = "" }) {
  const reduced = useReducedMotion();
  const [rollKey, setRollKey] = useState(0);
  const cell = useRef(null);
  const delay = index * 0.09;
  const draft = variant === "draft";
  const lift = variant === "featured" ? liftOf(item.result?.value) : null;
  const meta = [item.role, item.timeframe].filter(Boolean).join(" · ");

  const shell = {
    hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)" },
    shown: {
      clipPath: "inset(0% 0% 0% 0% round 28px)",
      transition: reduced ? { duration: 0 } : { duration: 0.75, ease: EASE, delay },
    },
  };
  const curtain = {
    hidden: { scaleY: 1 },
    shown: {
      scaleY: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: delay + 0.45 },
    },
  };

  // The <li> is observed unclipped: Chrome measures a target's visibility after its own
  // clip-path, so a fully clipped element never reaches the in-view threshold. The clip
  // lives on the inner wrapper and the variant names propagate down to it.
  return (
    <motion.li
      className={`${s.cell} ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        ref={cell}
        className={s.clip}
        variants={shell}
        // The clip only exists for the reveal; drop it so tilt and focus rings are never cut off.
        onAnimationComplete={(def) => {
          if (def === "shown" && cell.current) cell.current.style.clipPath = "none";
        }}
      >
      <BentoTile
        tone={tone}
        className={`${s.tile} ${s[variant]}`}
        amount={0.3}
        onHoverStart={item.result && !draft ? () => setRollKey((k) => k + 1) : undefined}
      >
        <div className={s.inner}>
          <div className={s.top}>
            <span className={s.meta}>{meta}</span>
            {draft ? (
              <span className={s.badge}><i aria-hidden="true" />In progress</span>
            ) : (
              <span className={s.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            )}
          </div>

          {item.result && !draft && (
            <div className={s.result}>
              <p className={s.number}>
                <SlotNumber value={item.result.value} rollKey={rollKey} delay={delay + 0.7} />
              </p>
              <p className={s.resultLabel}>{item.result.label}</p>
              {variant === "featured" && lift === null && item.highlights?.length > 0 && (
                <ul className={s.highlights} aria-label="More results">
                  {item.highlights.map((h, n) => (
                    <li key={h.label} className={s.highlight} style={{ "--d": `${0.9 + n * 0.12}s` }}>
                      <span className={s.highlightValue}>{h.value}</span>
                      <span className={s.highlightLabel}>{h.label}</span>
                    </li>
                  ))}
                </ul>
              )}
              {lift !== null && (
                <div className={s.bars} aria-hidden="true">
                  <span className={s.barRow}>
                    <span className={s.barName}>Control</span>
                    <span className={s.track}>
                      <span className={s.bar} style={{ "--w": (100 / (100 + lift)).toFixed(4) }} />
                    </span>
                  </span>
                  <span className={s.barRow}>
                    <span className={s.barName}>New</span>
                    <span className={s.track}>
                      <span className={`${s.bar} ${s.barWin}`} style={{ "--w": 1, "--d": "0.2s" }} />
                    </span>
                    <span className={s.barTag}>+{lift}%</span>
                  </span>
                </div>
              )}
            </div>
          )}

          {draft && (
            <div className={s.progress} aria-hidden="true">
              <span className={s.stripes} />
            </div>
          )}

          <div className={s.body}>
            <h3 className={s.title}>
              <Link href={`/work/${item.slug}`} className={s.link}>
                {item.title}
                <span className="sr-only">
                  {draft
                    ? ", case study in progress"
                    : `, case study${item.result ? `: ${item.result.value}, ${item.result.label}` : ""}`}
                </span>
              </Link>
            </h3>
            {draft && item.result && (
              <p className={s.draftResult}>
                <strong>{item.result.value}</strong> {item.result.label}
              </p>
            )}
            <p className={s.summary}>{item.summary}</p>
            {item.tools?.length > 0 && (
              <ul className={s.chips} aria-label="Tools and methods">
                {item.tools.slice(0, variant === "featured" ? 5 : 3).map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
            <span className={s.cta} aria-hidden="true">
              Read case study <Icon name="arrow" size={15} />
            </span>
          </div>
        </div>
      </BentoTile>
        <motion.span className={s.curtain} variants={curtain} aria-hidden="true" />
      </motion.div>
    </motion.li>
  );
}
