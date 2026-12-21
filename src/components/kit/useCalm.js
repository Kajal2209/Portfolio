"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// True while the header's motion toggle has set html[data-motion="paused"].
export function useMotionPaused() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setPaused(root.dataset.motion === "paused");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    return () => observer.disconnect();
  }, []);
  return paused;
}

// True when decorative JS motion should stay still: OS reduced-motion or the site toggle.
// Always false on the server and on the first client render, so markup hydrates cleanly.
export function useCalm() {
  // framer's useReducedMotion reads the media query during the first client render, which
  // differs from the server (always false) for reduced-motion users and breaks hydration.
  // Only honour it after mount.
  const reduced = useReducedMotion();
  const paused = useMotionPaused();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && (Boolean(reduced) || paused);
}
