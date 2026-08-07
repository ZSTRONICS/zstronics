# ZSTronics — Project Constitution

ZSTronics LLC (US-registered) sells AI automation to $1M–$50M businesses: n8n workflows, AI agents, chatbots, RAG, Company Brain knowledge systems, voice agents, email/SOP/P&L automation, lead-gen pipelines, DevOps, ERP, custom SaaS, business websites. This repo is the company website.

**Position (one sentence):** the transparent, engineering-led AI automation agency — fixed prices published on the site, a working demo of every automation we sell, first automation live in 30 days. **"The demo is the case study."**

## Read before building anything

1. `research/SYNTHESIS.md` — master brief (positioning, sitemap, design law, animation catalog, copy strategy, tech architecture). The eight files beside it hold implementation detail.
2. `docs/superpowers/plans/2026-08-06-zstronics-website.md` — the implementation plan.
3. `.claude/skills/zst-design-system/SKILL.md` — design tokens + anti-slop law (MANDATORY for any UI work)
4. `.claude/skills/zst-animation/SKILL.md` — animation standards + recipes (MANDATORY for any animation work)
5. `.claude/skills/zst-copy/SKILL.md` — copy rules + banned words (MANDATORY for any user-facing text)

## Commands (run in `website/`)

```
pnpm dev          # dev server
pnpm build        # production build — must pass clean before any task is "done"
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # vitest (rate-limit, schemas, flow engine, jsonld)
```

## Architecture map

- **Content modules are the single source of truth.** `src/content/**` (typed) → consumed by BOTH `app/(desktop)` and `app/m` templates. Never duplicate copy into components.
- **Mobile = dedicated pages, not responsive squeeze.** `middleware.ts` rewrites phone UAs from `/x` to `/m/x` (URL unchanged — Google dynamic serving, `Vary: User-Agent`). Desktop UAs hitting `/m/*` get 307'd back. Desktop pages are responsive 768px→4K; `/m` pages are purpose-built for phones.
- **Animations** live in `src/components/animations/<name>/` — `"use client"` leaf components. GSAP timelines (SVG demos) + Motion (React-state UI) + canvas only for `brain` and `voice`.
- **Lead pipeline (dogfooding):** every form/chatbot submission → `src/lib/leads/action.ts` (rate limit → honeypot → time trap → zod → sanitize) → self-hosted n8n webhook → Sheets + Resend + WhatsApp; Resend direct-send fallback so a lead is never lost. The diagram is published on `/contact`.
- **Business facts** (WhatsApp number, founder, Cal.com, GTM, pricing) live ONLY in `src/config/site.ts`, marked `// CONFIRM:` until verified. Never invent NAP data in JSON-LD.

## Non-negotiables (digest — full law in the skills)

- **The brand system is `website/design_handoff_zstronics_brand/` (2C Pinwheel) — final, client-delivered, never invent a value.** Signal Blue `#1B4DB1` (one primary action per screen), ink `#201E1D`, ground `#F3F2F2`, alert red `#EC3013` for negatives only. **Archivo only — no monospace.** Radius 0 everywhere. 2px ink rules between sections, 1px `#D6D4D2` inside cards; card grids use `gap: 2px` over ink (`.ink-grid`), never `divide-x`. No shadows, no gradients, no green, everything flush left, B&W photography only, no spinners.
- Copy: specific nouns and numbers; banned-word blacklist enforced by grep (see zst-copy skill).
- Animation: transform/opacity only, reduced-motion = completed state, deterministic first paint, IO-gated, ≤1 canvas loop live.
- Every interactive element: 6 states + visible focus ring. WCAG 2.2 AA minimum.
- SEO: unique metadata + self-canonical per page; `/thank-you` + `/lp/*` noindex; SSG everywhere.
- Budgets: LCP ≤1.8s · INP ≤150ms · CLS ≤0.05 · JS <300KB gz on landing routes.

## Git

Conventional commits; commit after each plan task; never commit `.env*`. Repo root is `e:/Personal/ZSTronics` (app in `website/`).
