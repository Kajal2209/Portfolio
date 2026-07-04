"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const HOVER_SELECTOR = "a, button, [data-cursor], .magnetic, .pcard, .stat, .post-row";

export default function Cursor() {
  const ref = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches && window.innerWidth > 900;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const el = ref.current;
    const dot = el.querySelector(".cursor__dot");
    const ring = el.querySelector(".cursor__ring");
    const label = el.querySelector(".cursor__label");

    let mx = innerWidth / 2, my = innerHeight / 2;
    let dx = mx, dy = my, rx = mx, ry = my;
    let frame;

    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    addEventListener("mousemove", onMove);

    const loop = () => {
      dx += (mx - dx) * 0.9; dy += (my - dy) * 0.9;
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      label.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };
    loop();

    const onOver = (e) => {
      const t = e.target.closest?.(HOVER_SELECTOR);
      if (!t) return;
      el.classList.add("is-hover");
      const txt = t.getAttribute("data-cursor");
      if (txt && txt.trim()) { el.classList.add("has-label"); label.textContent = txt; }
    };
    const onOut = (e) => {
      const t = e.target.closest?.(HOVER_SELECTOR);
      if (t && !t.contains(e.relatedTarget)) {
        el.classList.remove("is-hover", "has-label");
        label.textContent = "";
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    // magnetic pull
    const magnets = Array.from(document.querySelectorAll(".magnetic"));
    const magHandlers = magnets.map((m) => {
      const move = (e) => {
        const r = m.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        m.style.transform = `translate(${x * 0.28}px, ${y * 0.4}px)`;
      };
      const leave = () => { m.style.transform = ""; };
      m.addEventListener("mousemove", move);
      m.addEventListener("mouseleave", leave);
      return { m, move, leave };
    });

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      magHandlers.forEach(({ m, move, leave }) => {
        m.removeEventListener("mousemove", move);
        m.removeEventListener("mouseleave", leave);
      });
    };
  }, [pathname]);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className="cursor__dot" />
      <span className="cursor__ring" />
      <span className="cursor__label" />
    </div>
  );
}
