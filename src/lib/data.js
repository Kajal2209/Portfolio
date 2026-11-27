// Central content source — edit here to update the site.

export const profile = {
  name: "Kajal Paliwal",
  role: "Product Manager",
  tagline: "AI products · B2B SaaS",
  location: "Jaipur, India",
  email: "paliwalkajal2209@gmail.com",
  phone: "+91 63770 91043",
  phoneHref: "+916377091043",
  linkedin: "https://linkedin.com/in/kajal-Paliwal",
  // Add the file to /public and set e.g. "/kajal-paliwal-cv.pdf" to show the Download CV button.
  resume: null,
  // Add the file to /public and set e.g. "/kajal.jpg" to replace the hero placeholder.
  photo: "/kajal-headshot.png",
};

// Draft case studies appear only in `next dev`. Set `draft: false` once the
// real details are in; the page, card, and hero row then go live together.
export const showDrafts = process.env.NODE_ENV !== "production";

export const caseStudies = [
  {
    slug: "matcha-ai",
    draft: true,
    kind: "ai",
    label: "The build",
    title: "Matcha AI",
    summary: "A conversational AI product taken from concept to demo in a time-boxed build. It won SkillBrew's company-wide hackathon.",
    role: "Hackathon entry, SkillBrew",
    timeframe: null,
    result: { value: "1st", label: "Company-wide hackathon" },
    context: "Built for SkillBrew's company-wide hackathon, from concept to demo in a time-boxed build.",
    problem: null,
    decisions: null,
    behavior: null,
    evals: null,
    failures: null,
    outcome: "Won the company-wide hackathon.",
    reflection: null,
    proof: null,
    tools: ["Conversational AI"],
  },
  {
    slug: "skillbrew-ai-hiring",
    draft: true,
    kind: "ai",
    label: "In production",
    title: "AI hiring at SkillBrew",
    summary: "Resume screening, skill assessments, and AI-led interviews on an AI hiring platform, where a wrong output affects a real candidate.",
    role: "Product Manager",
    timeframe: "Apr 2026 — Present",
    result: null,
    context: "SkillBrew.AI automates resume screening, skill assessments, and AI-led interviews. I own AI-driven features end to end, from discovery and PRDs to sprint and release planning.",
    problem: null,
    decisions: null,
    behavior: null,
    evals: null,
    failures: null,
    outcome: null,
    reflection: null,
    proof: null,
    tools: ["Confluence", "Notion", "Jira"],
  },
  {
    slug: "onboarding-redesign",
    kind: "pm",
    title: "Onboarding redesign",
    summary: "Found where new users were leaving, rebuilt the flow, and proved the change with an A/B test.",
    role: "PM initiative",
    timeframe: "Two sprints",
    result: { value: "+32%", label: "Activation, A/B test across 1,200 users" },
    context: "A cross-functional squad rebuilding the onboarding flow across two sprints.",
    problem: "Funnel analysis showed a 40% drop-off at onboarding Step 3.",
    decisions: [
      "Focused the rebuild on the step with the highest drop-off.",
      "Tested the new flow in an A/B test across 1,200 users before asking for a full rollout.",
    ],
    outcome: "The redesigned flow delivered a 32% activation lift and won leadership approval for full production rollout.",
    reflection: null,
    proof: null,
    tools: ["Amplitude", "Hotjar", "Figma", "Confluence", "Jira"],
  },
  {
    slug: "auto-ai-platform",
    kind: "pm",
    title: "Auto AI Platform",
    summary: "Scoped and led the MVP, then redesigned login after discovery showed it was the biggest source of friction.",
    role: "Product lead",
    timeframe: "6-week MVP",
    result: { value: "6 wks", label: "MVP shipped, zero critical bugs" },
    context: "Led a team of three engineers from scope and PRD to launch.",
    problem: "Across 20+ discovery sessions, authentication came up as the #1 friction point.",
    decisions: [
      "Scoped the MVP and wrote the PRD before the build started.",
      "Prioritized a login redesign based on the discovery findings.",
    ],
    outcome: "Shipped in 6 weeks with zero critical post-launch bugs, which became the internal benchmark for future releases. Login time fell 60% and session depth rose 25%.",
    reflection: null,
    proof: null,
    tools: ["Discovery", "PRD", "Jira", "Figma", "Mixpanel"],
  },
  {
    slug: "yttrends",
    kind: "pm",
    title: "YTTrends",
    summary: "An analytics dashboard for creators, taken from product vision to a validated beta.",
    role: "Product vision and MVP",
    timeframe: "4-week MVP",
    result: { value: "80%", label: "Weekly active usage, against a 60% target" },
    context: "An analytics dashboard, validated with a 50-creator beta.",
    problem: null,
    decisions: [
      "Applied RICE scoring and mapped 12 detailed user stories to set the MVP scope.",
      "Validated product-market fit with a 50-creator beta.",
    ],
    outcome: "Reached 80% weekly active usage in month one, against a 60% target.",
    reflection: null,
    proof: null,
    tools: ["Product vision", "RICE", "Figma", "Miro"],
  },
];

export const visibleCaseStudies = caseStudies.filter((c) => showDrafts || !c.draft);

export const experience = [
  {
    when: "Apr 2026 — Present",
    tag: "AI Hiring · B2B SaaS",
    role: "Product Manager",
    org: "SkillBrew.AI",
    desc: "An AI hiring platform automating resume screening, skill assessments, and AI-led interviews. I own AI-driven features end to end — discovery, PRDs, sprint & release planning — and shape roadmap direction.",
    points: [
      "Confluence & Notion as a single source of truth for eng and design.",
      "Sprint planning, backlog refinement, and Jira execution kept delivery predictable.",
      "<strong>Won SkillBrew's company-wide hackathon</strong> — shipped <em>Matcha AI</em>, a conversational AI product, from concept to demo in a time-boxed build.",
    ],
  },
  {
    when: "Dec 2025 — Mar 2026",
    tag: "Roadmap · OKRs · GTM",
    role: "Product Manager",
    org: "Altas",
    desc: "Defined a 3-pillar roadmap tied to quarterly OKRs, giving engineering clear priorities and cutting scope-creep before sprint start.",
    points: [
      "Authored 10+ PRDs with tight acceptance criteria — shipped features ~20% ahead of schedule.",
      "Ran interviews with 30+ customers to shape a prioritized, next-quarter backlog.",
      "Drove a Sales · Marketing · CS launch that onboarded 200+ users in week one.",
    ],
  },
  {
    when: "Dec 2023 — Nov 2025",
    tag: "Intern → Full-Time",
    role: "Product Manager",
    org: "AutoText AI",
    desc: "Joined with an engineering focus and converted to full-time PM. Owned the full lifecycle of an AI writing SaaS from discovery to release.",
    points: [
      "Diagnosed onboarding drop-off in Mixpanel; shipped flow changes that raised completion 22% in one sprint.",
      "Built a PRD library of 10+ structured specs, cutting PM ↔ engineering back-and-forth.",
      "Ran fortnightly research with 30+ customers to improve adoption and cut churn.",
    ],
  },
];


export const certs = [
  "Product-Led Growth (PLG)",
  "PM Fundamentals — LinkedIn",
  "Agile with Atlassian Jira — Coursera",
  "Azure AI-900",
  "Azure DP-900",
  "AWS User Group Jaipur — Core Member",
  "AWS Campus Days — Lead Organizer",
];

// Hero tools row. `icon` is a simple-icons export name.
export const tools = [
  { name: "Jira", icon: "siJira" },
  { name: "Confluence", icon: "siConfluence" },
  { name: "Notion", icon: "siNotion" },
  { name: "Linear", icon: "siLinear" },
  { name: "Figma", icon: "siFigma" },
  { name: "Miro", icon: "siMiro" },
  { name: "Mixpanel", icon: "siMixpanel" },
  { name: "Hotjar", icon: "siHotjar" },
];

export const aboutStats = [
  { value: "3", label: "Years in product", icon: "calendar" },
  { value: "10+", label: "PRDs authored", icon: "doc" },
  { value: "30+", label: "Customers interviewed", icon: "chat" },
  { value: "1st", label: "Company hackathon", icon: "trophy" },
];

// Self-rated levels. Adjust freely; they're shown as bars.
export const skills = [
  { name: "Product strategy", level: 90, icon: "compass" },
  { name: "Discovery & research", level: 90, icon: "search" },
  { name: "PRDs & specs", level: 95, icon: "doc" },
  { name: "AI product & LLMs", level: 80, icon: "spark" },
  { name: "Evals & guardrails", level: 75, icon: "shield" },
  { name: "Prompt design", level: 80, icon: "chat" },
  { name: "Analytics & A/B tests", level: 85, icon: "chart" },
  { name: "Agile delivery", level: 90, icon: "loop" },
  { name: "SQL", level: 70, icon: "db" },
];

// Set to { quote, name, title } once you have a real one. Hidden on the live site while null.
export const testimonial = null;
