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

const bookHref = `mailto:${profile.email}?subject=${encodeURIComponent("Let's talk: AI PM role")}`;
const SPEED = 70; // px per second at playbackRate 1
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Each copy holds the phrase twice so one copy is always wider than the viewport,
// even on ultra-wide screens where the type size is capped.
const ROWS = [
  { key: "r1", parts: ["5,000+ candidates screened", "12+ languages"], dir: "left", phase: 0.3 },
  { key: "r2", parts: ["90%+ eval accuracy", "+32% activation"], dir: "right", phase: 0.55 },
  { key: "r3", parts: ["AI-native PM", "LLM evals", "Voice agents"], dir: "left", phase: 0.12 },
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
              <div
                key={row.key}
                className={`${s.row} ${s.enterRow} ${rowCls[row.key]}`}
                style={{ "--enter-x": row.dir === "left" ? "120px" : "-120px", "--enter-delay": `${0.1 + i * 0.12}s` }}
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
              </div>
            ))}
          </div>

          {/* Entrances are CSS keyframes so the photo and heading paint before hydration. */}
          <div className={`${s.photo} ${s.enterRise}`}>
            <Image
              src={profile.portrait}
              alt="Kajal Paliwal"
              width={360}
              height={450}
              priority
              sizes="(max-width: 760px) 78vw, 420px"
              className={s.img}
            />
          </div>

          <div className={s.fade} aria-hidden="true" />
        </div>

        <div className={s.content}>
          <div className={`${s.intro} ${s.enterUp}`} style={{ "--enter-delay": "0.3s" }}>
            <h1 id="hero-title" className={s.h1}>
              {profile.name}{" "}
              <span className={s.role}>AI-native Product Manager</span>
            </h1>
            <p className={s.lede}>
              I ship LLM and voice AI features that have to pass an eval set before they reach users.
              At {profile.employer} I took BrewVoice, a voice screening agent, to production in 12+
              languages and 5,000+ candidates.
            </p>
          </div>

          <div className={`${s.side} ${s.enterUp}`} style={{ "--enter-delay": "0.42s" }}>
            <p className={s.now}>
              <i className={s.dot} aria-hidden="true" />
              Open to AI PM roles · {profile.location}
            </p>
            <div className={s.ctas}>
              <Link href="/#work" className="btn btn--primary">See my AI work</Link>
              <a href={profile.resume} className="btn btn--ghost" download>
                Resume PDF <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className={s.links}>
              <a href={bookHref}>Book a chat</a>
              <span aria-hidden="true">·</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span> ↗
              </a>
            </p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
