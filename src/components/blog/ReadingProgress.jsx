"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useCalm } from "../kit/useCalm";
import styles from "./ReadingProgress.module.css";

/**
 * Scroll-linked reading bar pinned to the top edge of the viewport, above the header.
 * Decorative (the TOC shows position too), so it is hidden from assistive tech and
 * left out entirely under reduced motion or the site's motion pause.
 */
export default function ReadingProgress() {
  const calm = useCalm();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  if (calm) return null;
  return (
    <div className={styles.rail} aria-hidden="true">
      <motion.div className={styles.bar} style={{ scaleX }} />
    </div>
  );
}
