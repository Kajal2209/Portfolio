import * as brands from "simple-icons";

const PATHS = {
  calendar: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  doc: "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M8 13h8M8 17h5",
  chat: "M4 5h16v11H9l-5 4z M8 10h8",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4",
  chart: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3",
  loop: "M20 12a8 8 0 0 1-14 5.3M4 12A8 8 0 0 1 18 6.7M18 3v4h-4M6 21v-4h4",
  db: "M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  arrow: "M7 17L17 7M8 7h9v9",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z",
  linkedin: "M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.8-1.8 3.5-1.8 3 0 3.5 2 3.5 4.6V20h-4v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20h-4z",
  map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  rocket: "M14 4c3-1 5-1 6 0 1 1 1 3 0 6l-6 6-4-4zM10 12l-3 1-3 3 4 1M12 14l-1 3-3 3-1-4M15 8.5a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0",
  plus: "M12 3v18M3 12h18",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  grad: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6",
  quote: "M5 18c0-5 1.5-9 6-11l1 1.5c-2.5 1.4-3.5 3.3-3.5 5.5H11v4zm8 0c0-5 1.5-9 6-11l1 1.5c-2.5 1.4-3.5 3.3-3.5 5.5H19v4z",
};

const FILLED = new Set(["linkedin", "quote"]);

export function Icon({ name, size = 20, className }) {
  const filled = FILLED.has(name);
  return (
    <svg
      className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

// Keep in sync with --bg in globals.css.
const BG = "050A30";

function luminance(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(hex.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Brand colours under 3:1 against the background (Jira, Notion, Miro...) fall back to the text colour.
function readable(hex) {
  const [hi, lo] = [luminance(hex), luminance(BG)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05) >= 3 ? `#${hex}` : "var(--text)";
}

export function BrandIcon({ icon, size = 30 }) {
  const brand = brands[icon];
  if (!brand) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={readable(brand.hex)} aria-hidden="true">
      <path d={brand.path} />
    </svg>
  );
}
