"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import styles from "./Bento.module.css";

const SPRING = { stiffness: 210, damping: 22, mass: 0.6 };

function motionPaused() {
  return typeof document !== "undefined" && document.documentElement.dataset.motion === "paused";
}

/**
 * Bento tile host: tone colours, cursor spotlight (--x/--y), a small spring tilt that
 * follows a mouse pointer, and `data-inview` ("true" once scrolled into view) that the
 * CSS-only demos and number rolls key off. Children render inside the tile as-is.
 */
export default function BentoTile({
  as = "div",
  tone = "night",
  className = "",
  tilt = 4,
  amount = 0.35,
  onHoverStart,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const rect = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const Tag = motion[as] || motion.div;

  function onPointerEnter(e) {
    if (ref.current) rect.current = ref.current.getBoundingClientRect();
    if (e.pointerType === "mouse" && onHoverStart) onHoverStart();
  }

  function onPointerMove(e) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    // Measured on enter, before the tilt starts, so the tilt can't feed back into itself.
    const r = rect.current || el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    el.style.setProperty("--x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--y", `${(py * 100).toFixed(1)}%`);
    if (reduced || motionPaused()) return;
    rotateY.set((px - 0.5) * 2 * tilt);
    rotateX.set((0.5 - py) * 2 * tilt);
  }

  function onPointerLeave() {
    rect.current = null;
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Tag
      ref={ref}
      className={`${styles.tile} ${styles[tone] || ""} ${className}`}
      data-inview={inView ? "true" : "false"}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      <span className={styles.spot} aria-hidden="true" />
      {children}
    </Tag>
  );
}
