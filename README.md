# Personal Brand — Website Template

A high-fidelity personal-brand site built on the **OhhWells** starter architecture
(Next.js 14 App Router). A creator / founder site with a newsletter, podcast, and
"work with me" offers, populated with a sample persona (**Claire Bennett**, a
peak-performance coach) — swap in your own.

Aesthetic: **Mel Robbins–inspired earthy** — a warm cream canvas, espresso ink, oatmeal
surfaces, deep-espresso feature sections, and a single muted terracotta accent. No
gradients. Serif display (Fraunces) + humanist sans (Mulish). Imagery uses Unsplash
placeholders (swap for your own).

> **Variants:** the original minimal / editorial wireframe build is preserved at
> `TFO/personal-brand-minimal`.

## Pages

| Route | What's on it |
| ----- | ------------ |
| `/` | Hero · About teaser · Newsletter band · Podcast · Work-with-me cards · Testimonials |
| `/about` | Centered hero · Story (track record + human facts) · "Let's stay connected" CTA |
| `/work-with-me` | Hero · Offer blocks (with per-offer testimonial) · FAQ |
| `/newsletter` | The Promise signup card + social proof |
| `/contact` | Contact form · "Or find me on" socials |
| `/podcast` | Episode grid |

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Customize (mostly without touching components)

- **Brand look** → `src/content/brand.ts` — colors, fonts, spacing, radii. One file
  re-skins the entire site; tokens cascade as CSS variables (`--brand-*`).
- **Fonts** → `src/lib/fonts.ts` — currently Fraunces (serif display) + Mulish (body).
- **Copy & content** → `src/content/*.ts` — one file per page. Replace the `[PLACEHOLDER]` text.
- **Nav · footer · logo** → `src/content/global.ts`.
- **Images** → set `imageUrl` / `src` on the relevant content entry (tasteful placeholders
  render until you do). Add remote image hosts to `next.config.mjs`.

## Architecture

Each section is a **Type** (Hero, About, …) with one or more **Layouts** (`split`, `centered`, …)
registered in its `index.ts`. Pages choose a layout + content; components receive everything
via typed props — no hardcoded copy. Full conventions live in `CLAUDE.md`.

- Sections: `src/components/sections/<Type>/layouts/<Layout>/`
- Shared UI: `src/components/ui/` · Layout chrome: `src/components/layout/`
- Motion: scroll reveals & staggers in `src/components/motion/Reveal.tsx`
  (Motion library; respects `prefers-reduced-motion`).

## Notes

- The **newsletter** and **contact** forms are front-end only — wire `NewsletterForm` /
  `ContactForm` to your provider (ConvertKit, Beehiiv, a route handler, etc.).
- Copy is filled with a sample persona (Claire Bennett) — search & replace to make it yours.
- Set `NEXT_PUBLIC_SITE_URL` for correct canonical / sitemap / Open Graph URLs.
