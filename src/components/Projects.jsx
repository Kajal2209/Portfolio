"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";

// Receives plain case study objects from the server page.
export default function Projects({ items }) {
  const track = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const el = track.current;
    const measure = () => {
      setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const go = (i) => track.current.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <section id="projects">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Featured projects</p>
          <h2 className="title">Some of my recent work</h2>
        </header>

        <ul className="projects" ref={track}>
          {items.map((p, i) => (
            <li key={p.slug} className="project">
              <div className="project__thumb">
                <span className="project__num">{String(i + 1).padStart(2, "0")}</span>
                {p.image ? (
                  <Image src={p.image} alt="" fill sizes="(max-width: 760px) 90vw, 360px" />
                ) : (
                  <div className="thumb-mock" aria-hidden="true">
                    <b>{p.result ? p.result.value : p.title}</b>
                    <span>{p.result ? p.result.label : p.label}</span>
                    <i /><i /><i /><i /><i />
                  </div>
                )}
              </div>
              <div className="project__body">
                <h3>{p.title}{p.draft && <span className="chip chip--draft">Draft</span>}</h3>
                <p>{p.summary}</p>
                <Link href={`/work/${p.slug}`} className="project__link">
                  View project <Icon name="arrow" size={15} />
                  <span className="sr-only">: {p.title}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {pages > 1 && (
          <div className="dots" role="group" aria-label="Project pages">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i} type="button" onClick={() => go(i)}
                className={i === page ? "is-active" : undefined}
                aria-label={`Show page ${i + 1}`} aria-current={i === page}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
