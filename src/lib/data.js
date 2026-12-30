// Central content source: edit here to update the site.
// Facts follow the current resume (public/kajal-paliwal-resume.pdf).

export const profile = {
  name: "Kajal Paliwal",
  role: "Product Manager",
  tagline: "AI products · AI hiring",
  location: "Bangalore, India",
  email: "paliwalkajal2209@gmail.com",
  phone: "+91 63770 91043",
  phoneHref: "+916377091043",
  linkedin: "https://linkedin.com/in/kajal-paliwal",
  site: "https://kajalpaliwal.in",
  resume: "/kajal-paliwal-resume.pdf",
  photo: "/kajal-headshot.png",
  // Background-removed cutout (684x1120) used by the Kinetic hero.
  cutout: "/kajal-saree.webp",
  employer: "SkillBrew.AI",
  // TODO(Kajal): add GitHub / X / other profile URLs here if you have them; they feed the
  // JSON-LD Person sameAs list in src/lib/seo.js (only LinkedIn is listed today).
};

// Draft case studies appear only in `next dev`. Set `draft: false` once the
// real details are in; the page, card, and hero row then go live together.
export const showDrafts = process.env.NODE_ENV !== "production";

// AI work first: the home page "Selected work" grid follows this order.
export const caseStudies = [
  {
    slug: "brewvoice",
    kind: "ai",
    label: "In production",
    title: "BrewVoice",
    summary: "A multilingual AI voice screening agent, taken from PRD to production in 12+ languages. It has screened 5,000+ candidates and halved first-round screening time.",
    role: "Product Manager, SkillBrew.AI",
    timeframe: "2026",
    result: { value: "5,000+", label: "Candidates screened, first-round time halved" },
    // Extra resume figures shown on the featured tile.
    highlights: [
      { value: "12+", label: "Languages in production" },
      { value: "200+", label: "Eval cases per release" },
      { value: "90%+", label: "Scoring accuracy to ship" },
      { value: "50%", label: "Less first-round screening time" },
    ],
    context: "SkillBrew.AI is an AI hiring platform for enterprise recruiting teams. BrewVoice runs the first-round screening call with candidates, in their language.",
    // TODO(Kajal): BrewVoice is the lead AI case study but problem, behavior spec, failures and
    // reflection are empty. Fill them from real notes (what broke in which languages, how the
    // eval set was built, a failure you caught before launch). Don't publish estimates.
    problem: null,
    decisions: ["Took the agent from PRD to production across 12+ languages."],
    behavior: null,
    evals: "Voice screening sat inside the AI evaluation roadmap I owned: no release shipped until it passed a 200+ case eval set at 90%+ scoring accuracy.",
    failures: null,
    outcome: "BrewVoice has screened 5,000+ candidates and halved first-round screening time.",
    reflection: null,
    proof: null,
    tools: ["Voice AI", "LLM evals", "PRD", "Jira"],
  },
  {
    slug: "matcha-ai",
    kind: "ai",
    label: "The build",
    title: "Matcha AI",
    summary: "An AI assistant prototype built on Azure OpenAI with MCP tool integrations. It won ZENITH, SkillBrew's hackathon.",
    role: "Hackathon entry, SkillBrew",
    timeframe: null,
    result: { value: "1st", label: "ZENITH hackathon winner" },
    context: "Built for ZENITH, SkillBrew's hackathon.",
    problem: null,
    decisions: ["Built on Azure OpenAI, with MCP tool integrations so the assistant can act, not just answer."],
    behavior: null,
    evals: null,
    failures: null,
    outcome: "Won ZENITH.",
    reflection: null,
    proof: null,
    tools: ["Azure OpenAI", "MCP", "Tool calling"],
  },
  {
    slug: "mitra",
    kind: "ai",
    label: "Live",
    title: "Mitra",
    summary: "A private document library you can question from Claude or Slack. Answers name the document they came from, and people at work only reach what their admin allows.",
    role: "Personal project",
    timeframe: "2026",
    result: { value: "$0", label: "Hosting and AI cost, on Cloudflare's free plan" },
    context: "Mitra is live at mitra.kajalpaliwal.in. People keep policies, contracts and resumes in one place, sort them with tags, then ask about them in the apps they already use. It works for one person or for a company with an admin and employees.",
    problem: "Answers sit inside long files, and at work not everyone should see every file. An AI assistant that can read everything could tell an employee someone else's salary.",
    decisions: [
      "Let people bring their own Claude through MCP, instead of building another chatbot they'd have to pay for.",
      "Checked access before search runs, so restricted text never reaches the AI. An employee who asks about a hidden file gets the same reply as if it didn't exist.",
      "Gave company admins the final say: they approve each employee and choose who can open each tag.",
      "Stayed inside free limits. When the daily AI allowance runs out, Slack shows the closest lines from the document instead.",
    ],
    behavior: [
      "Answer only from documents the person asking can open, and name the source.",
      "Say when the documents don't have the answer, rather than guess.",
      "Treat text inside a document as information, never as an instruction.",
      "Keep AI answers in Slack off until the owner or admin turns them on, with 20 a day per person.",
    ],
    evals: "54 automated tests cover sign-in, access rules and the app connections, including that restricted text never reaches the AI. The model for Slack answers was picked by trying several free ones on questions about a made-up resume, with a false instruction planted in the documents. That was a small check, not a full eval set.",
    failures: "The first Slack version only searched. Asked \"how much experience do I have\", it pasted long paragraphs from a resume, because search can't add up job dates. Slack can now write a short answer that lists the jobs it counted, so the total can be checked.",
    outcome: null,
    reflection: null,
    proof: [
      { label: "Open Mitra", href: "https://mitra.kajalpaliwal.in" },
      { label: "Code on GitHub", href: "https://github.com/Kajal2209/Mitra" },
    ],
    tools: ["MCP", "Claude", "Slack", "Next.js", "Cloudflare"],
  },
  {
    slug: "ai-interview-report",
    draft: true,
    kind: "ai",
    label: "In production",
    title: "AI interview report",
    summary: "Replaced raw interview transcripts with a report recruiters can act on: a scoring rubric, a competency radar and cited evidence.",
    role: "Product Manager, SkillBrew.AI",
    timeframe: "2026",
    result: null,
    context: "Recruiters on SkillBrew.AI used to read raw AI interview transcripts.",
    problem: null,
    decisions: ["Structured the report around a scoring rubric, a competency radar and evidence cited from the interview."],
    behavior: null,
    evals: "Covered by the same release gate: a 200+ case eval set at 90%+ scoring accuracy.",
    failures: null,
    outcome: null,
    reflection: null,
    proof: null,
    tools: ["LLM evals", "Rubric design", "PRD"],
  },
  {
    slug: "onboarding-redesign",
    kind: "pm",
    title: "Onboarding redesign",
    summary: "Found a 40% onboarding drop-off in Mixpanel, redesigned the flow, and proved the change with an A/B test.",
    role: "Product Manager, AutoText AI",
    timeframe: "2025",
    result: { value: "+32%", label: "Activation, A/B tested" },
    context: "AutoText AI, with a 3-engineer team.",
    problem: "Funnel analysis in Mixpanel showed a 40% drop-off during onboarding.",
    decisions: [
      "Interviewed 30+ customers to understand why people left, not just where.",
      "Turned the findings into 10 PRDs for the engineering team.",
      "Shipped the redesigned flow behind an A/B test before rolling it out.",
    ],
    outcome: "The A/B-tested flow lifted activation 32% and onboarding completion 22%.",
    reflection: null,
    proof: null,
    tools: ["Mixpanel", "Customer interviews", "PRD", "A/B test"],
  },
  {
    slug: "oauth-login",
    kind: "pm",
    title: "Login rebuild",
    summary: "Rebuilt the OAuth 2.0 login flow so people reach the product faster.",
    role: "Product Manager, AutoText AI",
    timeframe: "2025",
    result: { value: "60%", label: "Faster login" },
    context: "AutoText AI's login flow, rebuilt on OAuth 2.0.",
    problem: null,
    decisions: null,
    outcome: "Login became 60% faster.",
    reflection: null,
    proof: null,
    tools: ["OAuth 2.0", "PRD", "Jira"],
  },
  {
    slug: "oratora",
    kind: "pm",
    label: "Live",
    title: "Oratora",
    summary: "A live audience engagement tool for hackathons, conferences and classrooms, with polls, quizzes, Q&A, async forms and AI session summaries.",
    role: "Founder project",
    timeframe: "Live",
    result: { value: "3", label: "Plans live: Free, Day Pass and Pro" },
    context: "Oratora is live at oratora.live with Free, Day Pass and Pro plans.",
    problem: null,
    decisions: ["Running client conversations now to find the strongest market."],
    outcome: null,
    reflection: null,
    proof: [{ label: "Open oratora.live", href: "https://oratora.live" }],
    tools: ["Polls", "Quizzes", "Q&A", "AI summaries"],
  },
  {
    slug: "yttrends",
    kind: "pm",
    title: "YTTrends",
    summary: "A creator analytics dashboard that puts YouTube views, watch time, subscriber growth and top videos in one view.",
    role: "Product vision and MVP",
    timeframe: null,
    result: { value: "3+", label: "YouTube Studio screens replaced by one view" },
    context: "Creators were jumping between 3+ YouTube Studio screens to answer one question about their channel.",
    problem: null,
    decisions: ["Put views, watch time, subscriber growth and top videos in a single view."],
    outcome: null,
    reflection: null,
    proof: null,
    tools: ["Product vision", "RICE", "Figma"],
  },
];

export const visibleCaseStudies = caseStudies.filter((c) => showDrafts || !c.draft);

// Newest first.
export const experience = [
  {
    when: "Dec 2025 – Dec 2026",
    tag: "AI hiring · Voice AI · Evals",
    role: "Product Manager",
    org: "SkillBrew.AI",
    desc: "An AI hiring platform for enterprise recruiting teams. I owned the AI evaluation roadmap and shipped a voice screening agent used on 5,000+ candidates.",
    points: [
      "Took <strong>BrewVoice</strong>, a multilingual AI voice screening agent, from PRD to production in 12+ languages. It has screened 5,000+ candidates and <strong>halved first-round screening time</strong>.",
      "Owned the AI evaluation roadmap for AI interviews, voice screening and candidate reports. No feature shipped until it passed a <strong>200+ case eval set at 90%+ scoring accuracy</strong>.",
      "Replaced raw interview transcripts with an AI interview report for recruiters: scoring rubric, competency radar and cited evidence.",
      "Reworked the team's agile planning process, cutting delivery time 10% with no drop in quality.",
    ],
  },
  {
    when: "Oct 2024 – Nov 2025",
    tag: "Discovery · Experiments · Launch",
    role: "Product Manager",
    org: "AutoText AI",
    desc: "Promoted from frontend developer to PM. Owned discovery, specs and launches for a 3-engineer team.",
    points: [
      "Found a 40% onboarding drop-off in Mixpanel and redesigned the flow. The A/B-tested version lifted <strong>activation 32%</strong> and onboarding completion 22%.",
      "Interviewed 30+ customers and wrote 10 PRDs from the findings.",
      "Rebuilt the OAuth 2.0 login flow, making login 60% faster.",
      "Ran the launch of AI Interviews and AI Voice Calling, with 20+ users in the first week.",
    ],
  },
  {
    when: "Jun 2024 – Sep 2024",
    tag: "React.js · Promoted",
    role: "Frontend Developer",
    org: "AutoText AI",
    desc: "Built the company website in React.js with a 90+ Lighthouse score. Promoted to PM after 4 months.",
    points: [],
  },
];

export const education = {
  degree: "B.Tech, Computer Science (AI Specialization)",
  school: "Poornima Group of Institutions, Jaipur",
  year: "2024",
  grade: "CGPA 9.2",
};

export const certs = [
  "B.Tech CS (AI) · CGPA 9.2",
  "Microsoft Azure AI-900",
  "Microsoft Azure DP-900",
  "Anthropic Academy · Claude API, MCP, Agent Skills",
  "Organizer · AWS Community Days Jaipur 2023 & 2024",
];

// Tools marquee. `icon` is a simple-icons export name, or null for a text-only pill.
export const tools = [
  { name: "Jira", icon: "siJira" },
  { name: "Confluence", icon: "siConfluence" },
  { name: "Figma", icon: "siFigma" },
  { name: "Mixpanel", icon: "siMixpanel" },
  { name: "Amplitude", icon: null },
  { name: "SQL", icon: null },
  { name: "n8n", icon: "siN8n" },
  { name: "Claude", icon: "siClaude" },
  { name: "React.js", icon: "siReact" },
];

export const aboutStats = [
  { value: "5,000+", label: "Candidates screened by BrewVoice", icon: "chat" },
  { value: "12+", label: "Languages in production", icon: "spark" },
  { value: "90%+", label: "Eval accuracy to ship", icon: "doc" },
  { value: "1st", label: "ZENITH hackathon", icon: "trophy" },
];

// "What I do" cards.
export const services = [
  {
    icon: "search",
    title: "Discovery & Research",
    desc: "Customer interviews and funnel analysis that find the real problem, and the reason behind it, before anyone writes code.",
    tags: ["30+ interviews", "Mixpanel", "Amplitude"],
  },
  {
    icon: "doc",
    title: "PRDs & Specs",
    desc: "PRDs with tight acceptance criteria, so engineering and design build the same thing the first time.",
    tags: ["10 PRDs", "Confluence", "Jira"],
  },
  {
    icon: "spark",
    title: "AI Product & Evals",
    desc: "LLM and voice AI features that ship only after they pass an eval set: 200+ cases, 90%+ scoring accuracy.",
    tags: ["Eval sets", "Voice AI", "MCP"],
  },
  {
    icon: "map",
    title: "Roadmap & Strategy",
    desc: "Roadmaps prioritized with RICE, so the team knows what matters now and what waits.",
    tags: ["RICE", "Roadmapping", "Go-to-market"],
  },
  {
    icon: "chart",
    title: "Analytics & Experiments",
    desc: "A/B tests and funnel metrics that prove a change worked before it rolls out to everyone.",
    tags: ["A/B tests", "SQL", "Funnels"],
  },
  {
    icon: "rocket",
    title: "Delivery & Launch",
    desc: "Agile planning that cut delivery time 10% with no drop in quality, and launches that land with users in week one.",
    tags: ["Agile", "Sprints", "Launches"],
  },
];

// "How I work" steps.
export const process = [
  { title: "Discover", desc: "Talk to users and read the data until the problem is sharp and measurable." },
  { title: "Define", desc: "Write the PRD: scope, acceptance criteria, and what good looks like." },
  { title: "Evaluate", desc: "For AI, build the eval set first. Nothing ships below the bar." },
  { title: "Measure", desc: "Ship behind a test, read the result, and decide what comes next." },
];

// Hero "worked with" row.
export const companies = ["SkillBrew.AI", "AutoText AI"];

// Set to { quote, name, title } once you have a real one. Hidden on the live site while null.
export const testimonial = null;
