"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useCalm } from "./useCalm";

// Renders a stat like "10+", "30+" or "1st". The server (and no-JS) markup shows the final
// value; once mounted, a value that is still off-screen resets to 0 and counts up when it
// scrolls into view. Screen readers always get the final value via the sr-only copy.
export default function CountUp({ value, className, duration = 1.4 }) {
  const match = /^(\d[\d,]*)(.*)$/.exec(String(value));
  const target = match ? Number(match[1].replace(/,/g, "")) : null;
  const grouped = match ? match[1].includes(",") : false;
  const suffix = match ? match[2] : "";

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const calm = useCalm();
  const [shown, setShown] = useState(target);
  const armed = useRef(false);

  // Arm the count only if the number is off-screen at mount, so nothing visible jumps to 0.
  useEffect(() => {
    if (target === null || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const offscreen = r.top > window.innerHeight || r.bottom < 0;
    if (offscreen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      armed.current = true;
      setShown(0);
    }
  }, [target]);

  useEffect(() => {
    if (!inView || !armed.current || target === null) return;
    armed.current = false;
    if (calm) { setShown(target); return; }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => { controls.stop(); setShown(target); };
  }, [inView, calm, target, duration]);

  if (target === null) return <span className={className}>{value}</span>;

  return (
    <span className={className} ref={ref}>
      <span aria-hidden="true" style={{ display: "inline-block", minWidth: `${String(value).length}ch`, fontVariantNumeric: "tabular-nums" }}>
        {grouped ? shown.toLocaleString("en-US") : shown}{suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
