import s from "./ServiceDemos.module.css";

/*
 * Small decorative UIs for the "What I do" tiles. Pure markup + CSS: each one plays once
 * when its tile gets data-inview="true" (set by BentoTile). They are aria-hidden by the
 * caller; the tile's heading and copy carry the meaning. No numbers here are invented:
 * the only figures shown are the real A/B result (+32% activation, +22% completion).
 */

function Discovery() {
  return (
    <div className={s.disc}>
      <div className={`${s.panel} ${s.transcript}`}>
        <p className={s.label}>Interview notes</p>
        <span className={s.line} style={{ "--w": "92%" }} />
        <span className={s.line} style={{ "--w": "68%" }} />
        <span className={s.hlRow}>
          <span className={s.hl} />
          <span className={s.line} style={{ "--w": "84%" }} />
        </span>
        <span className={s.line} style={{ "--w": "56%" }} />
        <span className={s.painTag}>Pain point</span>
      </div>
      <div className={s.board}>
        {[
          { sx: "-70%", sy: "-55%", r: "-14deg", fr: "-4deg" },
          { sx: "85%", sy: "-70%", r: "12deg", fr: "3deg" },
          { sx: "-60%", sy: "75%", r: "10deg", fr: "2deg" },
          { sx: "75%", sy: "60%", r: "-9deg", fr: "-3deg" },
        ].map((n, i) => (
          <span
            key={i}
            className={s.note}
            style={{ "--sx": n.sx, "--sy": n.sy, "--r": n.r, "--fr": n.fr, "--i": i }}
          >
            <i /><i />
          </span>
        ))}
        <span className={s.theme}>Theme found</span>
      </div>
    </div>
  );
}

const CRITERIA = [
  "Given a new user signs up",
  "When they reach step 3",
  "Then their progress is saved",
  "And the drop-off is tracked",
];

function Prd() {
  return (
    <div className={`${s.panel} ${s.doc}`}>
      <div className={s.docHead}>
        <span className={s.docTag}>PRD</span>
        <span className={s.line} style={{ "--w": "100%" }} />
        <span className={s.flip}>
          <span>In review</span>
          <span>Ready for dev</span>
        </span>
      </div>
      <p className={s.label}>Acceptance criteria</p>
      <ul className={s.criteria}>
        {CRITERIA.map((c, i) => (
          <li key={c} style={{ "--i": i }}>
            <svg className={s.box} viewBox="0 0 20 20" width="18" height="18">
              <rect className={s.boxBg} x="1" y="1" width="18" height="18" rx="5" />
              <path className={s.tick} d="M5.5 10.5l3 3 6-7" pathLength="1" />
            </svg>
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const CHECKS = ["Grounded in the resume", "Follows the rubric", "No protected attributes"];

function AiEval() {
  return (
    <div className={s.ai}>
      <div className={s.chat}>
        <p className={`${s.msg} ${s.user}`}>Does this candidate match the role?</p>
        <div className={`${s.msg} ${s.bot}`}>
          <span className={s.dots}><i /><i /><i /></span>
          <span className={s.answer}>
            <span className={s.line} style={{ "--w": "100%" }} />
            <span className={s.line} style={{ "--w": "86%" }} />
            <span className={s.line} style={{ "--w": "58%" }} />
            <span className={s.grounded}>
              <svg viewBox="0 0 20 20" width="12" height="12"><path d="M5 10.5l3 3 7-8" /></svg>
              Grounded
            </span>
          </span>
        </div>
      </div>
      <div className={`${s.panel} ${s.evals}`}>
        <p className={s.label}>Eval checks</p>
        <ul>
          {CHECKS.map((c, i) => (
            <li key={c} style={{ "--i": i }}>
              <span>{c}</span>
              <span className={s.badge}>
                <span>Pending</span>
                <span>Pass</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const COLUMNS = [
  { name: "Now", cards: [0.9, 0.7] },
  { name: "Next", cards: [0.8, 0.6] },
  { name: "Later", cards: [0.7] },
];

function Roadmap() {
  let k = 0;
  return (
    <div className={s.road}>
      <div className={s.kanban}>
        {COLUMNS.map((col) => (
          <div key={col.name} className={s.col}>
            <p className={s.colHead}>{col.name}</p>
            {col.cards.map((w) => {
              const i = k++;
              return (
                <span key={i} className={s.card} style={{ "--i": i }}>
                  <span className={s.line} style={{ "--w": `${w * 100}%` }} />
                  <span className={s.line} style={{ "--w": "40%" }} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className={s.rice}>
        <p className={s.label}>RICE</p>
        {[0.92, 0.64, 0.38].map((w, i) => (
          <span key={i} className={s.riceRow}>
            <span className={s.riceBar} style={{ "--w": w, "--i": i }} />
          </span>
        ))}
      </div>
    </div>
  );
}

function AbTest() {
  return (
    <div className={s.ab}>
      <div className={s.abChart}>
        <span className={s.grid} />
        <div className={s.abCol}>
          <span className={s.abBar} style={{ "--h": 0.7576 }} />
          <span className={s.abName}>A · Control</span>
        </div>
        <div className={s.abCol}>
          <span className={s.lift}>+32% activation</span>
          <span className={`${s.abBar} ${s.win}`} style={{ "--h": 1, "--d": "0.25s" }} />
          <span className={s.abName}>B · New flow</span>
        </div>
      </div>
      <p className={s.abNote}>Onboarding completion +22%</p>
    </div>
  );
}

function Burndown() {
  return (
    <div className={`${s.panel} ${s.burn}`}>
      <p className={s.label}>Sprint burndown</p>
      <svg className={s.chart} viewBox="0 0 240 120">
        <path className={s.axis} d="M8 6V112H234" />
        <path className={s.ideal} d="M8 14L232 110" />
        <path
          className={s.actual}
          d="M8 14L40 22L66 24L92 46L122 52L150 74L176 80L204 100L230 110"
          pathLength="1"
        />
        <circle className={s.endDot} cx="230" cy="110" r="4.5" />
      </svg>
      <span className={s.stamp}>Shipped</span>
    </div>
  );
}

export const serviceDemos = {
  search: Discovery,
  doc: Prd,
  spark: AiEval,
  map: Roadmap,
  chart: AbTest,
  rocket: Burndown,
};
