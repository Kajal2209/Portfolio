"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

// Generic scroll-into-view reveal. `as` picks the motion element (div, li, h2...).
export default function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 12,
  amount = 0.2,
  duration = 0.5,
  ...rest
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      // `initial` must match the server render, so reduced motion only removes the movement.
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={reduced ? { duration: 0 } : { duration, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
