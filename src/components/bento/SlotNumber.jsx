import styles from "./SlotNumber.module.css";

// "+32%" -> [{ ch: "+" }, { d: 3 }, { d: 2 }, { ch: "%" }]; "6 wks", "1st" keep their text.
function parse(value) {
  return Array.from(String(value)).map((ch) => (/\d/.test(ch) ? { d: Number(ch) } : { ch }));
}

const STRIP = Array.from({ length: 20 }, (_, i) => i % 10);

/**
 * Slot-machine number. Each digit is a 0–9 reel that rolls from 0 to its value once the
 * nearest `[data-inview="true"]` ancestor appears. Bump `rollKey` to roll it again.
 * Width is fixed from the first render (every reel is as wide as its widest digit), so no shift.
 */
export default function SlotNumber({ value, rollKey = 0, delay = 0, className = "" }) {
  const parts = parse(value);
  let reel = 0;
  return (
    <span className={`${styles.slot} ${className}`}>
      <span className="sr-only">{value}</span>
      <span className={styles.visual} aria-hidden="true">
        {parts.map((p, i) => {
          if (p.d === undefined) {
            return <span key={i} className={styles.char}>{p.ch}</span>;
          }
          const n = reel++;
          return (
            <span key={i} className={styles.window}>
              <span
                key={rollKey}
                className={`${styles.reel} ${rollKey ? styles.again : ""}`}
                style={{
                  "--to": `${-(10 + p.d) * 5}%`,
                  "--delay": `${delay + n * 0.12}s`,
                  "--again-delay": `${n * 0.06}s`,
                }}
              >
                {STRIP.map((d, j) => <span key={j}>{d}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
