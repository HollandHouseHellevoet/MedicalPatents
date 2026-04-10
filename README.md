# MedicalPatents.com

Marketing site for **Lexigent LLC** / **MedicalPatents.com** — a boutique
medical device patent practice led by **John Behles, Esq.**

Built with [Astro 5](https://astro.build), Tailwind CSS v4, and MDX content
collections. Static-exported, deployable to any static host (Cloudflare
Pages recommended).

## Stack

- **Astro 5** — content-first framework with near-zero client-side JS
- **Tailwind CSS v4** — via the new Vite plugin
- **MDX content collections** — services, industries, insights, FAQs
- **Self-hosted fonts** — Fraunces (display) + Inter (body)
- **Structured data** — full JSON-LD coverage (`LegalService`, `Person`,
  `Organization`, `FAQPage`, `BlogPosting`, `BreadcrumbList`)
- **LLM-crawler friendly** — `llms.txt`, `llms-full.txt`, permissive
  `robots.txt` for GPTBot / ClaudeBot / PerplexityBot / Google-Extended

## Getting started

```sh
npm install
npm run dev       # localhost:4321
npm run build     # static output to ./dist + llms-full.txt
npm run preview
```

## Project layout

```
public/                 Static assets, robots.txt, llms.txt, favicons
src/
  components/           UI primitives + schema emitters
  content/              MDX content collections
    services/           Practice areas
    industries/         Vertical landing pages
    insights/           Blog articles
    faqs/               FAQ entries
  layouts/              Page layouts
  lib/                  SEO + schema + site constants
  pages/                File-based routing
  styles/               Global CSS + tokens
scripts/                Build-time helpers (llms-full.txt builder)
functions/              Cloudflare Pages Functions (contact form handler)
```

## Pre-launch `TODO-USER-REVIEW` items

Every placeholder is marked with an inline `TODO-USER-REVIEW` comment. Before
going live you must confirm or replace:

- [ ] John Behles bio narrative (currently drafted from public sources)
- [ ] USPTO registration number
- [ ] Bar admissions
- [ ] Phone, email, mailing address
- [ ] Calendly account URL
- [ ] Attorney headshot image
- [ ] `RESEND_API_KEY` / form destination env var in the Cloudflare Pages
      dashboard
- [ ] Client testimonials and representative-matter copy

Search the codebase for `TODO-USER-REVIEW` to find every occurrence.

## SEO + LLM architecture

Everything SEO-related lives in two files:

- `src/lib/seo.ts` — meta, OpenGraph, Twitter Card helpers
- `src/lib/schema.ts` — typed JSON-LD builders

Every page flows through `src/layouts/BaseLayout.astro`, which renders
the `<head>` and emits site-wide schema. Page-specific schema is passed in
via the `schema` prop.

LLM-crawler files:

- `public/robots.txt` — explicit allow for GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended
- `public/llms.txt` — [llmstxt.org](https://llmstxt.org) standard index
- `public/llms-full.txt` — generated at build time from all MDX content

## Performance targets

- Lighthouse ≥ 95 on Performance / Accessibility / Best Practices / SEO
- LCP < 2.0s · CLS < 0.05 · INP < 150ms
- WCAG 2.2 AA baseline

## License

© Lexigent LLC. All rights reserved.
