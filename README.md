# Kajal Paliwal — Portfolio (Next.js)

A distinctive, interactive product-manager portfolio built with the 2026 award-winning
stack: **Next.js (App Router) · Framer Motion · GSAP ScrollTrigger · Lenis smooth scroll**.
Same "prettiest pink" editorial theme and fonts (Fraunces / Archivo / Space Mono) as the
original, now as proper reusable components — plus a real, editable **blog**.

## Run it

```bash
cd portfolio-next
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## What's inside

- **Hero** — GSAP intro timeline, animated pink-blob canvas, your photo blended into the
  theme, and a stat strip so the layout no longer feels empty. Text and image sit in a
  tightened two-column grid.
- **Impact** — animated count-up stats (Framer Motion).
- **Experience** — timeline of your three PM roles.
- **Projects** — GSAP pinned **horizontal scroll** gallery of case studies.
- **Toolkit** — skills grid + infinite tools marquee + certifications.
- **Writing** — latest posts teaser on the home page.
- **Blog** — `/blog` list + `/blog/[slug]` article pages rendered from Markdown.
- Global: magnetic **custom cursor**, **scroll progress** bar, **Lenis** smooth scroll,
  film-grain overlay, full `prefers-reduced-motion` support, SEO metadata.

## Project structure

```
src/
  app/
    layout.js            # fonts + global chrome (cursor, nav, footer, smooth scroll)
    page.js              # home page composition
    globals.css          # the pink design system
    blog/page.js         # blog index
    blog/[slug]/page.js  # article page (Markdown → HTML)
    not-found.js
  components/            # Hero, Impact, Projects, Nav, Cursor, Reveal, Counter, ...
  lib/
    data.js              # ← edit your experience, projects, skills, contact here
    posts.js             # blog Markdown loader
content/posts/*.md      # ← blog posts (edit / add Markdown files)
public/kajal-portrait.webp  # hero photo (4:5); kajal-headshot.* is the square crop
assets/photo-source/   # original photo the crops come from
```

## Editing content

- **Site copy / experience / projects / skills / contact:** `src/lib/data.js`
- **Blog posts:** add a `.md` file in `content/posts/` with front-matter:
  ```md
  ---
  title: "Post title"
  date: "2026-06-01"
  excerpt: "One-line summary for the list."
  tags: ["Discovery", "Analytics"]
  readTime: "5 min read"
  ---
  Your **Markdown** body...
  ```
- **Brand color:** the `--pink*` variables at the top of `src/app/globals.css`.

## Deploy

Zero-config on **Vercel** (`vercel` or connect the repo). Also works on Netlify / any Node host.
