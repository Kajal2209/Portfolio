# AI PM portfolio redesign

Goal: reposition Kajal Paliwal's portfolio for AI PM roles. A hiring manager should see AI product judgment and linked proof within 30 seconds.

## Direction: eval report

The site reads like an AI evaluation run. The hero tests claims about Kajal, and each passing row links to its evidence.

- Palette: `#202734` base, `#36415A` panels and lines, `#E0F8C7` text and light bands, `#B7D894` signal.
- Type: grotesque display, clean sans body, mono as a small "system" accent.
- Motion: one CSS-only eval run on load. Everything else is minimal. Reduced motion shows the final state.
- Removed: blob canvas, marquee, custom cursor, grain, Lenis, scroll progress, Impact, Toolkit.

## Structure

Homepage: Hero, AI work, PM foundations, How I build AI products, Experience, Writing, Contact.

Case studies live at `/work/[slug]` and share one template: scan strip, context, problem, decisions and trade-offs, outcome, reflection, proof. AI case studies add behavior spec, eval approach and failure analysis.

## Content rules

- All content stays in `src/lib/data.js`.
- No invented facts or metrics. The method section is labelled as an illustrative example.
- `draft: true` case studies appear only in development, with visible "Details coming" notes. In production their pages, cards and hero rows are hidden, and the hero count is derived from visible rows.
- Empty fields on published case studies are hidden in production.

## Open items

- Matcha AI and SkillBrew details from Kajal.
- Resume file and real site URL.
- Confirm reworded claims: 40% drop-off and years of experience.
