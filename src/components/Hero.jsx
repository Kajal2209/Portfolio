"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { profile } from "@/lib/data";
import s from "./Hero.module.css";

const EASE = [0.16, 1, 0.3, 1];
const SPEED = 70; // px per second at playbackRate 1
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Each copy holds the phrase twice so one copy is always wider than the viewport,
// even on ultra-wide screens where the type size is capped.
const ROWS = [
  { key: "r1", parts: ["5,000+ candidates screened", "12+ languages"], dir: "left", phase: 0.3 },
  { key: "r2", parts: ["90%+ eval accuracy", "+32% activation"], dir: "right", phase: 0.55 },
  { key: "r3", parts: ["AI product manager", "AI hiring"], dir: "left", phase: 0.12 },
];

function Star() {
  return (
    <svg className={s.star} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z" />
    </svg>
  );
}

function Copy({ parts, copyRef }) {
  const items = [...parts, ...parts];
  return (
    <span className={s.copy} ref={copyRef}>
      {items.map((t, i) => (
        <span key={i} className={s.item}>
          {t}
          <Star />
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const trackRefs = useRef([]);
  const copyRefs = useRef([]);
  const enabledRef = useRef(true);
  const rateRef = useRef(1);

  // ---- loop durations from measured copy width (≈70px/s) ----
  useIsoLayoutEffect(() => {
    const measure = () => {
      copyRefs.current.forEach((copy, i) => {
        const track = trackRefs.current[i];
        if (!copy || !track) return;
        const w = copy.getBoundingClientRect().width;
        if (!w) return;
        const next = w / SPEED;
        const prev = parseFloat(track.style.getPropertyValue("--dur")) || 0;
        // Ignore tiny changes so resizing doesn't make the loop jump.
        if (Math.abs(next - prev) / next > 0.04) track.style.setProperty("--dur", `${next.toFixed(2)}s`);
      });
    };
    measure();
    document.fonts?.ready?.then(measure);
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(measure, 150); };
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(t); window.removeEventListener("resize", onResize); };
  }, []);

  // ---- scroll-velocity skew + speed-up ----
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const gate = useMotionValue(1); // 0 when reduced or paused motion
  const skewL = useTransform([smooth, gate], ([v, g]) => {
    const d = Math.max(-6, Math.min(6, (-v / 2500) * 6));
    return g ? d : 0;
  });
  const skewR = useTransform(skewL, (v) => -v);

  const setRate = (r) => {
    if (Math.abs(r - rateRef.current) < 0.03 && r !== 1) return;
    rateRef.current = r;
    trackRefs.current.forEach((track) => {
      track?.getAnimations?.().forEach((a) => {
        if (typeof a.updatePlaybackRate === "function") a.updatePlaybackRate(r);
        else a.playbackRate = r;
      });
    });
  };

  useMotionValueEvent(smooth, "change", (v) => {
    if (!enabledRef.current) return;
    setRate(1 + Math.min(Math.abs(v) / 1800, 1.4));
  });

  // Follow <html data-motion="paused"> (set by the header toggle) and the OS preference.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const on = !reduced && root.getAttribute("data-motion") !== "paused";
      enabledRef.current = on;
      gate.set(on ? 1 : 0);
      if (!on) setRate(1);
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    return () => mo.disconnect();
  }, [reduced, gate]);

  const rowCls = { r1: s.r1, r2: s.r2, r3: s.r3 };

  return (
    <MotionConfig reducedMotion="user">
      <section id="top" className={s.hero} aria-labelledby="hero-title">
        <div className={s.stage}>
          <div className={s.rows} aria-hidden="true">
            {ROWS.map((row, i) => (
              <motion.div
                key={row.key}
                className={`${s.row} ${rowCls[row.key]}`}
                initial={{ opacity: 0, x: row.dir === "left" ? 120 : -120 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.12 }}
              >
                <motion.div className={s.skew} style={{ skewX: row.dir === "left" ? skewL : skewR }}>
                  <div
                    ref={(el) => { trackRefs.current[i] = el; }}
                    className={`${s.track} ${row.dir === "left" ? s.toLeft : s.toRight}`}
                    style={{ "--phase": row.phase }}
                  >
                    <Copy parts={row.parts} copyRef={(el) => { copyRefs.current[i] = el; }} />
                    <Copy parts={row.parts} />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className={s.photo}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          >
            <Image
              src={profile.cutout}
              alt="Kajal Paliwal"
              width={684}
              height={1120}
              priority
              sizes="(max-width: 760px) 62vh, 470px"
              className={s.img}
            />
          </motion.div>

          <div className={s.fade} aria-hidden="true" />
        </div>

        <div className={s.content}>
          <motion.div
            className={s.intro}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            <h1 id="hero-title" className={s.h1}>
              {profile.name}{" "}
              <span className={s.role}>Product Manager for AI products</span>
            </h1>
            <p className={s.lede}>
              From ambiguous business goals to shipped AI products: discovery, PRDs, launch and iteration.
            </p>
          </motion.div>

          <motion.div
            className={s.side}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
          >
            <p className={s.now}>
              <i className={s.dot} aria-hidden="true" />
              Now building AI hiring at {profile.employer}
            </p>
            <div className={s.ctas}>
              <Link href="/#work" className="btn btn--primary">View my work</Link>
              <Link href="/#contact" className="btn btn--ghost">Get in touch</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
