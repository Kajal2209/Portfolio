"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/lib/data";
import { Icon } from "./Icons";

export default function Skills() {
  const reduced = useReducedMotion();
  return (
    <section id="skills">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">My skills</p>
          <h2 className="title">What I bring to a product team</h2>
        </header>
        <ul className="skills">
          {skills.map((s) => (
            <li key={s.name} className="skill">
              <Icon name={s.icon} size={20} className="skill__icon" />
              <span className="skill__name">{s.name}</span>
              <span className="skill__level">{s.level}%</span>
              <span
                className="skill__track" role="meter" aria-label={s.name}
                aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}
              >
                <motion.span
                  className="skill__fill"
                  style={{ width: `${s.level}%` }}
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
