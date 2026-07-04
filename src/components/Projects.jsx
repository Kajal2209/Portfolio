"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";

export default function Projects() {
  const section = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.innerWidth <= 760) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const el = track.current;
      const getX = () => -(el.scrollWidth - window.innerWidth + window.innerWidth * 0.06);
      gsap.to(el, {
        x: getX,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => "+=" + (el.scrollWidth - window.innerWidth + window.innerHeight * 0.4),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    // give fonts/layout a beat, then measure
    const t = setTimeout(refresh, 300);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <section className="projects" id="projects" ref={section}>
      <div className="projects__intro">
        <p className="section-label">04 — Featured Projects</p>
        <h2 className="section-title">Selected case work.</h2>
        <p className="projects__hint" aria-hidden="true">Scroll to explore →</p>
      </div>
      <div className="projects__viewport">
        <div className="projects__track" ref={track}>
          {projects.map((p) => (
            <article className="pcard" data-cursor key={p.idx}>
              <span className="pcard__idx">{p.idx}</span>
              <h3 className="pcard__title">{p.title}</h3>
              <p className="pcard__role">{p.role}</p>
              {p.body.map((b, i) => (
                <p className="pcard__body" key={i} dangerouslySetInnerHTML={{ __html: b }} />
              ))}
              <ul className="pcard__stack">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </article>
          ))}
          <article className="pcard pcard--cta" data-cursor="Say hi">
            <h3 className="pcard__title">Let&apos;s build the next one.</h3>
            <Link href="/#contact" className="pcard__link magnetic">Start a conversation →</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
