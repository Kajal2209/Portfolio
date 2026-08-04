// Central content source — edit here to update the site.

export const profile = {
  name: "Kajal Paliwal",
  role: "Product Manager",
  tagline: "Applied AI Product · B2B SaaS",
  location: "Bangalore, India",
  email: "paliwalkajal2209@gmail.com",
  phone: "+91 63770 91043",
  phoneHref: "+916377091043",
  linkedin: "https://linkedin.com/in/kajal-Paliwal",
  // Lives at public/Kajal Paliwal AI PM resume.pdf — spaces are URL-encoded here.
  // resumeFile is the name the browser saves it as.
  resumeUrl: "/Kajal%20Paliwal%20AI%20PM%20resume.pdf",
  resumeFile: "Kajal-Paliwal-Product-Manager-Resume.pdf",
};

export const heroStats = [
  { value: "32%", label: "Activation lift" },
  { value: "40%", label: "Drop-off killed" },
  { value: "60%", label: "Less auth friction" },
  { value: "~2 yrs", label: "Owning AI SaaS" },
];

export const impact = [
  { num: 32, suffix: "%", label: "Activation lift from an onboarding redesign, validated by A/B test across 1,200 users." },
  { num: 40, suffix: "%", label: "Onboarding drop-off eliminated at the point of highest funnel friction." },
  { num: 60, suffix: "%", label: "Less auth friction — login time cut while session depth rose 25%." },
  { num: 200, suffix: "+", label: "New users onboarded in week one of a cross-functional GTM launch, beating target." },
];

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

export const projects = [
  {
    idx: "01",
    title: "Auto AI Platform",
    role: "Product Lead",
    body: [
      "Scoped the MVP, authored the PRD, and led a 3-engineer team to ship in 6 weeks with <strong>zero critical post-launch bugs</strong> — the internal benchmark for future releases.",
      "Ran 20+ discovery sessions, identified authentication as the #1 friction point, and redesigned login to cut login time 60% while raising session depth 25%.",
    ],
    stack: ["Discovery", "PRD", "Jira", "Figma", "Mixpanel"],
  },
  {
    idx: "02",
    title: "Onboarding Redesign",
    role: "PM Initiative",
    body: [
      "Diagnosed a 40% drop-off at onboarding Step 3 through funnel analysis and led a cross-functional squad to rebuild the flow across two sprints.",
      "Designed an A/B test across 1,200 users; the redesigned flow delivered a <strong>32% activation lift</strong> and won leadership approval for full production rollout.",
    ],
    stack: ["Amplitude", "Hotjar", "Figma", "Confluence", "Jira"],
  },
  {
    idx: "03",
    title: "YTTrends",
    role: "Analytics Dashboard",
    body: [
      "Set the product vision, applied RICE scoring, mapped 12 detailed user stories, and shipped the MVP in 4 weeks.",
      "Validated product-market fit with a 50-creator beta, hitting <strong>80% weekly active usage</strong> in month one against a 60% target.",
    ],
    stack: ["Product Vision", "RICE", "Figma", "Miro"],
  },
];

export const skills = [
  { title: "Product", body: "Strategy · Roadmapping · Discovery · Lifecycle Ownership · PRDs & Specs · Backlog · Sprint & Release Planning · OKRs & KPIs · GTM" },
  { title: "AI Product", body: "LLM Applications · Agentic Workflows · Tool Use & MCP · Subagent Orchestration · Retrieval & Context Design · Prompt Engineering · Model Evaluation & Guardrails · Human-in-the-Loop UX" },
  { title: "Discovery & Research", body: "User Research · Customer Interviews · Usability Testing · JTBD · Market & Competitive Analysis · Persona Development" },
  { title: "Analytics & Experimentation", body: "Mixpanel · Amplitude · Google Analytics · Microsoft Clarity · Hotjar · A/B Testing · Funnel & Cohort Analysis · SQL" },
  { title: "Delivery & Prioritization", body: "Agile / Scrum · Backlog Refinement · Release Management · RICE · MoSCoW · Kano" },
  { title: "Foundation", body: "B.Tech, Computer Science (AI Specialization) · CGPA 9.4 / 10.0 · Hands-on with the Claude API, Claude Code & MCP — I prototype to pressure-test feasibility before I spec it" },
];

export const tools = ["Jira", "Confluence", "Notion", "Linear", "Figma", "Miro", "Mixpanel", "Amplitude", "Hotjar", "SQL"];

// Anthropic Academy record — transcribed from the Skilljar profile (Jun–Jul 2026).
// 22 courses completed, 21 with an issued certificate. These are course-completion
// certificates, not proctored certifications — the UI copy says so.
export const credentials = {
  headline: {
    issuer: "Anthropic Academy",
    courses: 22,
    certificates: 21,
    tracks: 4,
    period: "Jun — Jul 2026",
  },
  learningPath: {
    title: "AI Fluency for pK-12 Educators",
    detail: "Learning path completed — 2 of 2 courses, Jul 2026",
  },
  tracks: [
    {
      title: "AI Fluency",
      blurb: "Anthropic's framework for working with AI deliberately — delegation, description, discernment, and diligence — applied across audiences.",
      items: [
        { name: "AI Fluency: Framework & Foundations", note: "10 / 10" },
        { name: "AI Capabilities and Limitations" },
        { name: "AI Fluency for Builders" },
        { name: "AI Fluency for educators" },
        { name: "AI Fluency for students" },
        { name: "AI Fluency for pK-12 Educators" },
        { name: "AI Fluency for Small Businesses" },
        { name: "AI Fluency for nonprofits" },
        { name: "Teaching AI Fluency" },
        { name: "AI Fluency for pK-12 Train the Trainer", note: "Completed" },
      ],
    },
    {
      title: "Claude Platform & Development",
      blurb: "The developer surface of the platform — API, tooling, and the agentic coding workflow — enough to prototype and pressure-test feasibility myself.",
      items: [
        { name: "Claude 101" },
        { name: "Claude Platform 101" },
        { name: "Building with the Claude API" },
        { name: "Claude Code 101" },
        { name: "Claude Code in Action" },
        { name: "Introduction to Claude Cowork" },
      ],
    },
    {
      title: "Agents, MCP & Deployment",
      blurb: "How agentic systems actually get built and shipped — tool integration via MCP, subagent orchestration, and enterprise cloud deployment.",
      items: [
        { name: "Introduction to Model Context Protocol" },
        { name: "Model Context Protocol: Advanced Topics" },
        { name: "Introduction to agent skills" },
        { name: "Introduction to subagents" },
        { name: "Claude with Amazon Bedrock" },
        { name: "Claude on Google Cloud" },
      ],
    },
  ],
  other: {
    title: "Cloud, Product & Community",
    blurb: "Earlier credentials and the community work alongside them.",
    items: [
      { name: "Azure AI-900" },
      { name: "Azure DP-900" },
      { name: "Product-Led Growth (PLG)" },
      { name: "PM Fundamentals — LinkedIn" },
      { name: "Agile with Atlassian Jira — Coursera" },
      { name: "AWS User Group Jaipur — Core Member" },
      { name: "AWS Campus Days — Lead Organizer" },
    ],
  },
};
