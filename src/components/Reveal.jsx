"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

// Generic scroll-into-view reveal. `as` picks the motion element (div, li, h2...).
export default function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 28,
  amount = 0.25,
  duration = 0.75,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
