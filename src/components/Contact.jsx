"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { Icon } from "./Icons";
import Magnetic from "./kit/Magnetic";
import s from "./Contact.module.css";

const EASE = [0.16, 1, 0.3, 1];
const WORDS = ["Let's", "build", "AI", "people", "trust."];
const CALL_SUBJECT = "Let's book a call";

const IST = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false,
});

// Client-only clock: the server and first client render show a placeholder, so they always match.
function useIstTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const tick = () => setTime(IST.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts / older browsers.
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("copy failed");
}

function CopyButton({ text }) {
  const [state, setState] = useState("idle"); // idle | copied | error
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await copyText(text);
      setState("copied");
    } catch {
      setState("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };

  return (
    <>
      <button type="button" className={s.copy} data-state={state} onClick={onCopy}>
        <span className={s.copyIcon} aria-hidden="true">
          <svg className={s.iconCopy} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
          <svg className={s.iconCheck} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span className={s.copyLabel}>
          {state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy email"}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : state === "error" ? "Could not copy. The address is " + text : ""}
      </span>
    </>
  );
}

export default function Contact() {
  const reduced = useReducedMotion();
  const time = useIstTime();
  const city = profile.location.split(",")[0];

  return (
    <section id="contact" className={s.contact}>
      <div className="wrap">
        <header className={s.head}>
          <p className="eyebrow">06 · Contact</p>
          <motion.h2
            className={s.headline}
            aria-label="Let's build AI people trust."
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: reduced ? 0 : 0.09 }}
          >
            {WORDS.map((w, i) => (
              <Fragment key={w}>
                <span className={s.mask} aria-hidden="true">
                  <motion.span
                    className={`${s.word} ${i === WORDS.length - 1 ? s.accentWord : ""}`}
                    variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                    transition={reduced ? { duration: 0 } : { duration: 0.9, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
                {i < WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </motion.h2>
          <p className={s.lede}>
            I&apos;m open to AI-native Product Manager roles: LLM features, evals and agents. Tell me about the problem you&apos;re solving.
          </p>
        </header>

        <div className={s.grid}>
          {/* email */}
          <div className={`${s.tile} ${s.email}`}>
            <p className={s.label}><Icon name="mail" size={16} /> Email</p>
            <a className={s.address} href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className={s.actions}>
              <Magnetic>
                <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                  Write to me <Icon name="arrow" size={16} />
                </a>
              </Magnetic>
              <CopyButton text={profile.email} />
            </div>
          </div>

          {/* linkedin */}
          <a className={`${s.tile} ${s.link} ${s.linkedin}`} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <span className={s.label}><Icon name="linkedin" size={16} /> LinkedIn</span>
            <span className={s.tileTitle}>Connect on LinkedIn</span>
            <span className={s.go} aria-hidden="true"><Icon name="arrow" size={20} /></span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          {/* book a call */}
          <div className={`${s.tile} ${s.call}`}>
            <span className={s.label}><Icon name="calendar" size={16} /> Book a call</span>
            <a className={`${s.tileTitle} ${s.stretch}`} href={`mailto:${profile.email}?subject=${encodeURIComponent(CALL_SUBJECT)}`}>
              Pick a time over email
            </a>
            <span className={s.go} aria-hidden="true"><Icon name="arrow" size={20} /></span>
            <a className={s.phone} href={`tel:${profile.phoneHref}`}>
              <Icon name="phone" size={15} /> {profile.phone}
            </a>
          </div>

          {/* location + live clock */}
          <div className={`${s.tile} ${s.where}`}>
            <span className={s.label}><Icon name="map" size={16} /> Based in</span>
            <div className={s.whereRow}>
              <p className={s.tileTitle}>{profile.location}</p>
              <p className={s.clock}>
                <span className={s.clockTime} aria-hidden="true">
                  {time ? (
                    <>
                      {time.slice(0, 2)}<span className={s.colon}>:</span>{time.slice(3)}
                    </>
                  ) : "--:--"}
                </span>
                <span className={s.zone}>IST · UTC+5:30</span>
                {time && <span className="sr-only">Current time in {city}: {time}</span>}
              </p>
            </div>
            <span className={s.pulse} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
