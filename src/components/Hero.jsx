"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { heroStats, profile } from "@/lib/data";

export default function Hero() {
  const root = useRef(null);
  const canvasRef = useRef(null);

  // Intro timeline
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero__portrait", { opacity: 0, scale: 0.92, y: 30, rotate: -4, duration: 1.2, ease: "power3.out" }, 0)
        .from(".hero__title .word", { yPercent: 115, duration: 1.1, stagger: 0.09 }, 0.1)
        .from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.7 }, "-=0.7")
        .from(".hero__lede", { y: 24, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero__meta, .hero__creds", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.55")
        .from(".hero__stat", { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.5")
        .from(".hero__tag, .hero__badge", { opacity: 0, y: 12, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(".hero__scroll", { opacity: 0, duration: 0.8 }, "-=0.4");
    }, root);
    return () => ctx.revert();
  }, []);

  // Pink blob canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    const palette = ["#F4457E", "#FF9EC2", "#C4185B", "#FFC9DD", "#FF2E7E"];
    let w, h, dpr, blobs = [], raf;
    const COUNT = reduced ? 4 : 7;

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const seed = () => {
      blobs = Array.from({ length: COUNT }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.min(w, h) * (0.18 + Math.random() * 0.28),
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        c: palette[i % palette.length],
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "multiply";
      blobs.forEach((b) => {
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r; if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r; if (b.y > h + b.r) b.y = -b.r;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c + "55"); g.addColorStop(1, b.c + "00");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize(); seed(); draw();
    const onResize = () => { resize(); seed(); if (reduced) draw(); };
    addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", onResize); };
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <canvas className="hero__canvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">
            <span>Product Manager</span> · <span>Applied AI</span> · <span>B2B SaaS</span>
          </p>

          <h1 className="hero__title">
            <span className="line"><span className="word">Kajal</span></span>
            <span className="line"><span className="word italic">Paliwal</span></span>
          </h1>

          <p className="hero__lede">
            I ship LLM and agentic products into B2B SaaS — scoping what the model
            should own, where the human stays in the loop, and how we know it
            worked. An <em>engineering foundation</em>, and a bias for measurable
            outcomes.
          </p>

          <div className="hero__meta">
            <a className="hero__pill magnetic" href="#projects" data-cursor="Explore">
              <span>View selected work</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a className="hero__pill hero__pill--ghost magnetic" href={profile.resumeUrl} download={profile.resumeFile} data-cursor="Download">
              <span>Resume</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v12M6 12l6 6 6-6M4 20h16" /></svg>
            </a>
          </div>

          <p className="hero__creds">
            <span className="dot pulse" /> {profile.location} · Open to opportunities
            <b>22 Anthropic Academy certificates · 2026</b>
          </p>

          <div className="hero__stats">
            {heroStats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <figure className="hero__portrait">
          <span className="hero__badge">Open to work</span>
          <div className="hero__frame">
            <Image src="/kajal.png" alt="Kajal Paliwal" width={880} height={1100} priority />
            <span className="hero__tint" aria-hidden="true" />
          </div>
          <figcaption className="hero__tag"><span className="dot" /> Small luxuries, shipped daily</figcaption>
        </figure>
      </div>

      <div className="hero__scroll" aria-hidden="true"><span>Scroll</span><i /></div>
    </section>
  );
}
