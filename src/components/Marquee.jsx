"use client";

import { motion, useReducedMotion } from "framer-motion";

// Seamless infinite marquee. `items` is an array of strings; `star` inserts a
// pink divider between items (editorial style used in the hero).
export default function Marquee({ items, duration = 26, star = false, className = "" }) {
  const reduce = useReducedMotion();
  const content = (
    <>
      {items.map((it, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "2.4rem" }}>
          <span>{it}</span>
          {star && <span className="star" aria-hidden="true">✳</span>}
        </span>
      ))}
    </>
  );

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <motion.div
        className="marquee__track"
        animate={reduce ? {} : { x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {content}
        {content}
      </motion.div>
    </div>
  );
}
