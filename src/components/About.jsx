import Image from "next/image";
import {
  siJira, siConfluence, siFigma, siMixpanel, siN8n, siClaude, siReact,
} from "simple-icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { Icon } from "./Icons";
import CountUp from "./kit/CountUp";
import { aboutStats, certs, profile, tools } from "@/lib/data";
import s from "./About.module.css";

const BRANDS = { siJira, siConfluence, siFigma, siMixpanel, siN8n, siClaude, siReact };

// Circle of r=84 around (100,100), starting at 12 o'clock; circumference = 2πr ≈ 527.8.
const RING_PATH = "M100,16 a84,84 0 1,1 0,168 a84,84 0 1,1 0,-168";
const RING_TEXT = "AI-NATIVE PM · EVALS · AGENTS · BANGALORE · ";
const RING_LENGTH = 525;

const STAT_TONES = [s.toneWine, s.toneBlush, s.toneGarnet, s.toneNight];
const STAT_AREAS = [s.s1, s.s2, s.s3, s.s4];

function ToolPill({ tool }) {
  const brand = BRANDS[tool.icon];
  return (
    <li className={s.pill}>
      {brand && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={brand.path} />
        </svg>
      )}
      {tool.name}
    </li>
  );
}

// One marquee row: the tool set is repeated so a half-track is always wider than the tile,
// then the half is duplicated so translateX(-50%) loops seamlessly.
function MarqueeRow({ items, reverse }) {
  const half = [...items, ...items];
  return (
    <div className={`${s.row} ${reverse ? s.reverse : ""}`}>
      <ul className={s.track}>
        {half.map((t, i) => <ToolPill key={`a${i}`} tool={t} />)}
      </ul>
      <ul className={s.track}>
        {half.map((t, i) => <ToolPill key={`b${i}`} tool={t} />)}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className={s.about}>
      <div className="wrap">
        <SectionHead eyebrow="05 · About" title="An AI-native PM, from code to evals">
          Product sense with an engineer&apos;s eye, aimed at AI features people can rely on.
        </SectionHead>

        <div className={s.bento}>
          {/* (a) bio */}
          <Reveal className={`${s.tile} ${s.bio}`}>
            <p className={s.kicker}>Hi, I&apos;m Kajal</p>
            <h3 className={s.bioTitle}>I build AI products, and I build with AI.</h3>
            <p className={s.bioText}>
              I&apos;m an AI Product Manager with 3 years turning LLMs, voice AI and agents into
              products people trust. At SkillBrew.AI I owned
              the AI evaluation roadmap: no AI feature shipped until it passed a 200+ case eval set at
              90%+ scoring accuracy, and BrewVoice, our voice screening agent, went to production in
              12+ languages.
            </p>
            <p className={s.bioText}>
              I started as a frontend developer at AutoText AI and was promoted to PM after four
              months, so my specs come engineer-ready and I can talk tool calling with engineers. Claude and n8n are
              in my daily toolkit, and my Matcha AI prototype on Azure OpenAI and MCP won
              SkillBrew&apos;s ZENITH hackathon. B.Tech in Computer Science with an AI specialization;
              based in {profile.location.split(",")[0]}.
            </p>
          </Reveal>

          {/* (e) cutout photo with rotating ring */}
          <Reveal className={`${s.tile} ${s.photo}`} delay={0.08}>
            <div className={s.stage}>
              <span className={s.disc} aria-hidden="true" />
              <svg className={s.ring} viewBox="0 0 200 200" aria-hidden="true">
                <defs><path id="about-ring-path" d={RING_PATH} /></defs>
                <text className={s.ringText}>
                  <textPath href="#about-ring-path" textLength={RING_LENGTH} lengthAdjust="spacing">
                    {RING_TEXT}
                  </textPath>
                </text>
              </svg>
              <Image
                src={profile.cutout}
                alt="Kajal Paliwal"
                width={684}
                height={1120}
                sizes="(max-width: 600px) 60vw, (max-width: 1000px) 40vw, 240px"
                className={s.cutout}
              />
            </div>
          </Reveal>

          {/* (b) stats */}
          {aboutStats.map((st, i) => (
            <Reveal key={st.label} className={`${s.tile} ${s.stat} ${STAT_AREAS[i % 4]} ${STAT_TONES[i % 4]}`} delay={0.05 * i}>
              <Icon name={st.icon} size={22} className={s.statIcon} />
              <CountUp value={st.value} className={s.statValue} />
              <p className={s.statLabel}>{st.label}</p>
            </Reveal>
          ))}

          {/* (d) certifications */}
          <div className={`${s.tile} ${s.certs}`}>
            <h3 className={s.tileTitle}>Certifications &amp; community</h3>
            <ul className={s.certList}>
              {certs.map((c, i) => (
                <Reveal as="li" key={c} className={s.cert} delay={0.06 * i} y={10}>
                  <span className={s.certMark} aria-hidden="true" />
                  {c}
                </Reveal>
              ))}
            </ul>
          </div>

          {/* (c) tools marquee */}
          <Reveal className={`${s.tile} ${s.tools}`}>
            <h3 className={s.tileTitle}>Daily toolkit</h3>
            <ul className="sr-only">
              {tools.map((t) => <li key={t.name}>{t.name}</li>)}
            </ul>
            <div className={s.marquee} aria-hidden="true">
              <MarqueeRow items={tools} />
              <MarqueeRow items={[...tools].reverse()} reverse />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
