"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCalm } from "./useCalm";

const SPRING = { stiffness: 220, damping: 16, mass: 0.4 };

// Wraps a single interactive child and lets it drift a few px toward a mouse pointer,
// springing back on leave. Touch, pen, reduced motion and paused motion get no movement.
export default function Magnetic({ children, strength = 0.28, max = 10, className }) {
  const calm = useCalm();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const onMove = (e) => {
    if (calm || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    x.set(Math.max(-max, Math.min(max, dx)));
    y.set(Math.max(-max, Math.min(max, dy)));
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.span
      className={className}
      style={{ x, y, display: "inline-flex" }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.span>
  );
}
