# ZSTronics — Website Build Synthesis (Master Brief)

**Date:** 2026-08-06
**Audience:** Website architect + build team. This document is the single source of truth distilled from all eight research files (`competitors-usa.md`, `competitors-intl.md`, `design-benchmarks.md`, `animation-techniques.md`, `seo-technical.md`, `conversion-copy.md`, `tool-aesthetics.md`, `chatbot-integrations.md`).
**Stack assumption:** Next.js 15 App Router + Tailwind, statically generated marketing pages, deployed behind a CDN.

---

## 1. Market Positioning

### 1.1 The one-sentence position

> **ZSTronics is the transparent, engineering-led AI automation agency for $1M–$50M businesses: fixed prices published on the site, a working demo of every automation we sell, and your first automation live in 30 days.**

### 1.2 Why this position (competitor-gap logic)

Thirteen US and eleven international competitors converge on the same site, the same narrative, and the same secrecy. The exploitable gaps, in priority order:

1. **Pricing transparency.** 11 of 13 US competitors hide all pricing; roughly half internationally. Publishing "starting at" bands with a de-risk device (fixed written quote after a free audit; audit fee credited to the build) instantly differentiates, pre-qualifies leads, and wins the SMB/mid-market segment that won't book a call blind. Every agency that publishes prices pairs them with reversibility — we do both.
2. **Live demos instead of a logo wall.** Only Azumo demos its own product on-site ("Talk to Charli"). As a new LLC with no logo wall, ZSTronics's strongest trust asset is the site itself behaving like the product: nine animated service demos, a scripted concierge chatbot, a form that visibly runs on our own n8n pipeline, sub-5-minute lead response. **"The demo is the case study."**
3. **Own two unclaimed categories.** Nobody leads with **"Company Brain"** (internal knowledge systems) or **P&L/finance automation** for SMB owners. Dedicated landing pages + content let ZSTronics own these terms before anyone else claims them.
4. **Tool-agnostic breadth, tool-specific SEO.** n8n Lab and 2V are chained to n8n's brand; XRay to Zapier. Position as "right tool for the job" (n8n, Make, Zapier, custom code, Claude/OpenAI, voice) while still shipping tool-specific SEO pages (n8n automation is our biggest keyword surface).
5. **A named methodology with a timeline promise.** Brand the delivery process (recommend: **Audit → Blueprint → Build → Evolve**) with the promise "**first automation live in 30 days**." The "Evolve" step turns projects into retainers and answers the hand-off fear (AI-DOS pattern).
6. **Honesty as differentiation.** Borrow London Axion's "What Automation Cannot Fix" section and the walk-away clause ("if the audit shows automation won't pay off, we'll tell you — and you keep the roadmap"). No US competitor does this.
7. **Founder-forward.** Buyers of $5k–$50k projects want a person, not a brand. Named founder, photo, short video, "Talk to the founder" CTA (NineTwoThree's best-performing move).

### 1.3 Target customer and qualification

- **Primary:** US businesses doing **$1M–$50M revenue**, owner/ops-led, drowning in manual work (2V's hero-qualifier move, plus the transparency 2V lacks).
- **Secondary:** UK/EU/AU English-speaking SMBs (monolingual German/French competitors leave the English-capable EU-compliant slot open; note GDPR/data-residency copy on relevant pages).
- **Disqualify politely:** sub-$1k budgets route to nurture content, not calls.

### 1.4 Trust plan for a zero-case-study launch (use ALL of these)

1. Transparent pricing bands + fixed written quotes.
2. Live demos: animated service demos, on-site chatbot, dogfooded contact pipeline with its diagram published.
3. Published 4-step process with per-step deliverables and timelines (process transparency is the strongest case-study substitute).
4. Founder page + video + credentials.
5. Productized paid audit ($950 fixed, credited to build, walk-away clause).
6. Guarantee: "First workflow live in 30 days or you don't pay."
7. Design-partner micro-testimonials (1–2 sentences, specific moments of value) traded for discounts; convert to full metric-led case studies within a quarter.
8. Seed Clutch profile immediately; pursue n8n/Make/Zapier partner certifications ASAP.
9. Never fabricate logos, reviews, or results — one fake artifact poisons everything.

---

## 2. Definitive Sitemap (multi-page)

Every page below is a real route with its own metadata, canonical, and JSON-LD. Services get one page each — this is the primary SEO surface competitors under-build (Morningside's thin nav) or over-build (Roboyo's maze).

### Core pages

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Proven narrative order: outcome-led hero + qualifier ("for businesses doing $1M+") → animated workflow hero demo → problem framing → named 4-step methodology → services grid → proof strip (demos + micro-testimonials until case studies exist) → stats/status bar (mono type) → pricing teaser → FAQ → audit CTA |
| `/services` | Services index | Overview grid of all 14 services grouped into 4 clusters (Automate Operations / Talk to Customers / Know Everything / Build & Run); each card links to its page. Doubles as the "Custom AI Automation" umbrella pitch |
| `/pricing` | Pricing | **The differentiator page.** Bands: single workflow build $2k–$6k · multi-system project $6k–$20k · custom software $15k+ · care plan from $500/mo · audit $950 (credited). Each with de-risk copy ("fixed written quote after free audit", "ongoing cost = tool fees only, typically $40–$180/mo"). FAQ + scoping-call CTA |
| `/process` | How We Work | The named methodology (Audit → Blueprint → Build → Evolve), week-by-week timeline, per-step deliverables (sample audit report screenshot, redacted architecture diagram), the 30-day promise, the walk-away clause, "What automation cannot fix" honesty section |
| `/work` | Proof / Case Studies | At launch: live demos, sample deliverables, teardown links, design-partner micro-testimonials. Structured so metric-led case cards ("X hrs/month saved, Y% faster") slot in as they land. Every future case study = `/work/[slug]` |
| `/about` | About / Founder | Founder story, photo, video, credentials, what we refuse to do, US LLC registration details in footer (UK-style regulatory trust move), team/stack |
| `/audit` | Free Automation Audit | **Primary lead magnet + conversion page.** The 3-step qualifying form (§5.4). This is where the sticky site-wide CTA lands |
| `/book` | Book a Call | Inline Cal.com embed — the always-works fallback for popup embeds site-wide |
| `/contact` | Contact | Form (same 3-step or short variant) + email + phone + WhatsApp + the dogfooding diagram: "This form runs on the same n8n automation we build for clients" |
| `/blog` | Blog / Teardowns | Authority + SEO: teardown-style articles ("How we'd automate invoice intake for a 10-person contractor"), comparison content (n8n vs Zapier vs Make — Inno-Mation's best SEO asset), pricing-guide content. Posts at `/blog/[slug]` |
| `/thank-you` | Thank-you | Conversion trigger page (`noindex`): Cal.com embed "pick your audit slot now" + one relevant teardown |

### Service pages (14 — the money pages, `/services/[slug]`)

| Route | Service | Notes |
|---|---|---|
| `/services/n8n-automation` | n8n Workflow Automation | Biggest keyword surface; hero = the n8n-style canvas animation |
| `/services/ai-agents` | AI Agents | Agents that *do*, human-in-the-loop guardrails |
| `/services/chatbots` | AI Chatbots | Live demo = the site's own widget |
| `/services/rag` | RAG & Document AI | Technical-buyer SEO term; citations-first pitch |
| `/services/company-brain` | Company Brain | **Category-ownership page** — knowledge systems, Obsidian-style graph animation |
| `/services/voice-agents` | AI Voice Agents | Waveform demo; missed-calls stats |
| `/services/lead-gen` | Lead-Gen Pipelines | Speed-to-lead pitch; funnel animation |
| `/services/email-automation` | Email Automation | Triage/draft/send pipeline animation |
| `/services/finance-automation` | P&L & Finance Automation | **White-space page** — close-the-books, AR/invoice, live P&L |
| `/services/sop-automation` | SOP Automation | SOPs that execute themselves |
| `/services/devops` | DevOps & Cloud | CI/CD pipeline animation + terminal |
| `/services/erp` | ERP Implementation | One system of record; weeks not 18 months |
| `/services/custom-software` | Custom SaaS & Internal Tools | Replace per-seat subscriptions with owned software |
| `/services/business-websites` | Business Websites | "The site is the first automation we build for you" |

Each service page template: keyword H1 with a number → animated service demo → problem framing → what we build (named tools) → ROI mini-math block → mini process + timeline → per-service FAQ (FAQPage schema) → primary CTA "Get a fixed quote for [service]" (pre-filled multi-step form).

### Utility & system pages

| Route | Purpose |
|---|---|
| `/privacy-policy`, `/terms` | **Day-1 requirements** — Google/Meta ads are disapproved without them |
| `/lp/[campaign]` | Ad landing pages: same design system, stripped nav (logo + CTA), message-matched H1, one form. `noindex` or canonical to organic equivalent |
| `/sitemap.xml`, `/robots.txt` | Via `sitemap.ts` / `robots.ts` file conventions |
| 404 | Custom, with audit CTA |

**Explicitly deferred (not at launch):** Industries vertical pages (add 2–3 once real clients exist — thin verticals read as spam), standalone FAQ page (FAQs live per-page), geo pages (anti-pattern at scale), multilingual.

---

## 3. Design Direction — Non-Negotiable Principles

**Named direction: "Industrial blueprint precision."** Futurism = telemetry, schematics, monospace data, hairline engineering grids — a control room, not a nightclub. Lock all tokens in a `DESIGN.md` **before** the first page is built; AI slop is the visible absence of decisions.

1. **One typeface family, committed; mono for metadata.** Geist Sans (display + body, max 5–6 sizes) + Geist Mono for labels, stats, timestamps, nav eyebrows, buttons, status strips. Both free/open. Tight tracking, engineering-cold. No Inter-by-default.
2. **Near-monochrome + exactly ONE accent.** Ink near-black (#0A0A0A-class) on paper/true white, accent = industrial signal orange (see Open Decisions). Aggressive contrast, nothing muddy. The accent appears in small doses (active states, data pulses, one CTA per viewport) — never as a background wash. **No purple/indigo gradients, ever.**
3. **Light-first, blueprint-textured.** Dark mode is the AI-slop reflex; the credible contrarian move (Anthropic lesson) is a light "engineering paper" base. Dark appears only inside deliberate panels: terminals, dashboards, the Company Brain canvas.
4. **Visible structure: hairline borders, blueprint grid, crosshair markers.** 0.5–1px section borders at ~8% alpha; dot/line grid texture at 10–15% opacity in hero and section breaks; crosshair corner markers; 8px spacing scale; 12-col grid. Pages read as engineered documents, not floating cards. Elevation by border and tone — **no glassmorphism, no glows, no blob gradients, no shadow stacks.**
5. **Sharp radius language: 0–4px.** No uniform 12–16px shadcn fingerprint. If shadcn primitives are used, restyle tokens until the origin is invisible.
6. **Motion is fast, physical, and purposeful.** 150–300ms, custom cubic-bezier, transform/opacity only, six designed states on every interactive element (default/hover/focus/active/disabled/loading), designed focus rings. **One signature cinematic moment** (the hero workflow); everything else calm. `prefers-reduced-motion` always honored.
7. **Real artifacts, zero clip art.** Product screenshots, honest pipeline/architecture diagrams, terminal output, dashboards. No stock photos, no 3D robots, no glowing brains, **no emoji as icons** — custom glyphs, mono symbols (→ ▸ ●), or numbered mono labels instead.
8. **Specificity IS the design.** Every headline carries a specific noun or number. Understated mono status labels ("47 automations shipped · 99.9% uptime") instead of "✨ AI-Powered" pills. Transparent pricing on the page is itself a design differentiator (PostHog proof).
9. **Asymmetric, editorial layout.** Left-aligned hero type with the artifact/diagram right; varied-cell bento where grids are needed. Never the centered-hero + three-uniform-cards median layout.
10. **The AI-slop blacklist is law.** Banned outright: indigo→purple→cyan gradients; glassmorphism/neon glow; emoji icons; centered hero + 3 rounded cards; "Unlock the power of AI" copy; unmodified Inter; stock robots; reflexive dark mode; mesh/blob backgrounds; fake logo soup; uniform large radii; animate-everything; "AI-Powered" badges; raw shadcn. Any two of these appearing together is a build-stopping defect.

---

## 4. Animation Catalog (definitive build list)

**Stack:** GSAP 3.13+ (free incl. all plugins — ScrollTrigger, DrawSVG, MotionPath, MorphSVG) via `useGSAP()` from `@gsap/react`, + Motion (`motion/react`, LazyMotion + `m`, ~4.6 kB) for React-state UI. JS scroll triggers are the baseline (Firefox still gates CSS scroll timelines); CSS `animation-timeline` only as `@supports` enhancement. Every animation: `"use client"` leaf component, deterministic first paint (no `Math.random()` in render), transform/opacity(+dashoffset) only, IntersectionObserver play/pause, shared `useReducedMotion` hook + `gsap.matchMedia` + CSS fallback block. Reduced-motion users see completed-state static diagrams. Heavy canvas scenes behind `next/dynamic ssr:false` with static SVG fallback. Legal rule: original "inspired-by" SVG in each tool's visual language — never real logos, app icons, or the Molty mascot; tool names in plain text only.

| # | Animation | Page / section | Medium & technique |
|---|---|---|---|
| 1 | **n8n-style workflow executing** (signature moment) | Home hero; reused smaller on `/services/n8n-automation` | Inline SVG, hand-laid 5–7 nodes on a dot-grid canvas (16–20px spacing, ~100px rounded-square nodes, label BELOW node, one half-pill trigger node, 2px bezier connectors `d = max(40, 0.5·|x2−x1|)`). GSAP master timeline: DrawSVG connector draw-in → trigger pulse → MotionPath data-dot travels edge → node lights (pre-blurred glow crossfade) → green corner tick pops (scale 0→1.15→1) → "n items" pill fades in → marching-ants dashed overlay (CSS keyframes) on active edges. Plays on load (never scroll-gated — LCP). Loop with 1.5–2s repeatDelay. Include one yellow sticky note. Accent shifted off n8n's #FF6D5A/#EA4B71 |
| 2 | **Email pipeline** (received → classified → drafted → sent) | `/services/email-automation` | Inline SVG 4-stage horizontal pipeline. GSAP timeline with labels: envelope slides in; classifier tag chips flick (opacity/y stagger) then lock with scale-pop; draft lines wipe in (`scaleX` rects); paper-plane launches on MotionPath arc; check draws (DrawSVG). Stagger 2–3 envelopes at different phases ("pipeline under load") |
| 3 | **Agents working a task queue** | `/services/ai-agents` | Hybrid: DOM task cards (Motion `AnimatePresence` + `layout`/`layoutId` shared-element fly-to-agent) + SVG agent avatars with thinking pulse and `stroke-dashoffset` progress rings. Deterministically-seeded parallel task durations; done-stack counter ticks |
| 4 | **Company Brain knowledge graph** (Obsidian-style) | `/services/company-brain`; teaser on `/services/rag` | **Canvas 2D** + hand-rolled `d3-force` (~8 kB: manyBody −80, link 50, center, collide; alphaTarget 0.02 perpetual drift). ~120 pooled nodes, radius by link count, faint edges, zoom-faded labels, roaming "focus" that brightens one neighborhood while dimming rest to ~18%; new nodes spawn every ~2s from "Docs / Slack / Email" sources with link draw-in ripple. Color-coded clusters: SOPs / Clients / Automations / Knowledge. `next/dynamic ssr:false`, DPR cap 2, IO + `document.hidden` pause. Reduced motion: frozen settled layout |
| 5 | **DevOps deploy pipeline** | `/services/devops` | Inline SVG commit→build→test→deploy→prod with progress-ring stages, DrawSVG ticks, artifact dot traveling, `scaleX` connector fills, "v2.4.1 live" badge; DOM terminal log panel beneath (line-by-line fade-in, no per-char typing). Every 3rd loop: a test fails red, auto-retries green (self-healing story) |
| 6 | **Voice-agent waveform** (Siri-style) | `/services/voice-agents` | **Canvas 2D** sine ribbon: 3 translucent layered paths, ~200 pts, `y = Σ Aᵢ·sin(kᵢx+ωᵢt)·envelope(x)`; no Web Audio. GSAP timeline mutates amplitude target (listen → user speaks → agent replies with color swap + transcript line). Reduced motion: static mid-amplitude snapshot + transcript |
| 7 | **Lead-gen funnel filling** | `/services/lead-gen` | Inline SVG funnel; ~20 pooled dot elements on MotionPath bezier fall-paths from source icons; liquid fill via clipped `translateY` rects; honest mid-funnel drop-offs; survivors pop into "meeting booked" stack; per-stage counters tick |
| 8 | **P&L reconciling** | `/services/finance-automation` | **DOM** ledger table, `tabular-nums` mandatory. GSAP/Motion number counters (`useMotionValue` + `Intl.NumberFormat`), staggered row fade-ins, highlight bar sweeping rows, green checks, two amber mismatches re-ticking to corrected values, "−$1,240 found" delta badge, net total spring-settle + underline draw. Plays **once** on `whileInView` with replay affordance — no loop |
| 9 | **Chatbot conversation** | `/services/chatbots` | **DOM** chat UI; full transcript SSR'd for SEO, client replays it. Motion `AnimatePresence` bubbles, CSS typing-dots indicator, typewriter via motion-value char-count (~30–40 chars/s), quick-reply chips stagger in, one inline action card ("✓ Order #8412 refunded"). Crossfade reset loop |
| 10 | **Terminal typing** (supporting motif) | `/services/devops`, `/services/custom-software`, agent/OpenClaw-flavored sections | DOM terminal chrome (traffic-light dots, #0d1117, JetBrains Mono class): 40ms/char typing, `steps(1)` blinking block cursor, instant output after 300ms pause, braille spinner. Generic prompt lines only — no Molty, no OpenClaw branding |
| 11 | **Grafana-style monitoring panel** | `/process` (Evolve step) and/or `/pricing` care-plan section | Inline SVG dark panel (#111217/#181b1f): time-series lines drawing left-to-right (dashoffset), big-number stat panel counting up, green/yellow/red status cells. Sells "we monitor what we ship" |
| 12 | **Dogfooding pipeline diagram** | `/contact` (and `/audit` confirmation) | Small inline SVG: form → webhook → Sheets/email/WhatsApp fan-out with one traveling dot (MotionPath) and marching-ants edges. Labels the real production pipeline |
| 13 | **Stats/status strip counters** | Home, `/work` | Motion spring counters, `tabular-nums`, fire once on view. **Never animate from zero on loop** (documented template artifact/anti-pattern) |
| 14 | **Micro-interaction system** | Site-wide | 150–300ms transform/opacity: card border brightening, link underline slide, button press depth, staggered section reveals (IO-triggered), designed focus rings. One shared easing set in tokens |

**Performance budget:** 60fps sustained; ≤1 canvas loop running at a time (IO-gate); `content-visibility: auto` on below-fold sections; test at 4× CPU throttle; `role="img"` + `aria-label` on diagrams.

---

## 5. Copy Strategy

### 5.1 Tone rules

1. **Radical specificity.** Name the job, the tool, and a number in every headline. Buyers pattern-match vague AI language to low-effort vendors. Test: if a competitor could paste the headline on their site, rewrite it.
2. Hero headlines **under ~8 words**; mechanism and proof live in the subhead.
3. Short sentences. Second person. Present tense. Numbers over adjectives.
4. **Name tools** (n8n, HubSpot, QuickBooks, Slack, Claude, Twilio) — tool names are trust signals and pre-qualify integrations.
5. Anchor every claim in one of three metric families: **hours saved** (6.1–7.2 hrs/worker/week medians), **cost reduced** ($0.08/min AI voice vs $7.16/human call; 67% lower invoice cost), **response speed** (5-minute response = 21× qualification; 78% pick the first responder).
6. Unowned metrics are labeled **"typical for this type of automation"** — never implied client results. No fabricated logos/testimonials/numbers, ever.
7. ROI mini-math blocks on service pages: "10 hrs/wk × $40/hr × 52 = $20,800/yr recovered — typical build $3–6k."
8. Honesty beats hype: keep the "what automation cannot fix" section, credible constraints ("we take on 3 builds a month"), and the walk-away clause.

### 5.2 Banned words (hard blacklist)

Unlock · Unleash · Harness · Empower · Elevate · Transform · Revolutionary · Cutting-edge · State-of-the-art · Game-changer · Leverage · Utilize · Seamless · Streamline · Supercharge · Revolutionize · "Solutions" (as a noun for services) · "In today's fast-paced world…" · "Unlock the power of AI" · "Build faster. Ship smarter." · ✨/"AI-Powered" badge pills.

**Replacements:** name the concrete result ("cut close time from 5 days to 2"), the mechanism ("one webhook, no copy-paste"), the deliverable ("email triage automation"), the stack ("built on n8n + Claude + your CRM"); "use" instead of leverage; "runs itself / off your plate / gets done without you" instead of transform-family verbs.

### 5.3 Per-service value props (best picks — lead with these)

| Service | Lead value prop |
|---|---|
| AI automation (umbrella) | "Give every knowledge worker back 6+ hours a week — the tasks they hate are exactly the ones machines do best." + "Scoped in a week, live in 2–4 weeks, paying for itself inside a quarter." |
| n8n workflows | "Self-hosted n8n means no per-task fees: 100,000 executions a month for the price of a VPS, not a Zapier enterprise bill." + "Delivered with error handling, retry logic, and alerting — automations that fail loudly, not silently." |
| AI agents | "Agents that don't just answer — they do: update the CRM, issue the refund, chase the invoice, escalate the exception to a human." + "Human-in-the-loop by design." |
| Chatbots | "Answer every visitor in under a second, at 3 am, in any language — ~65% of routine questions resolved with zero staff time." + "Trained on YOUR docs and pricing — it books calls, not recites FAQs." |
| RAG | "AI that answers from your documents — with citations — instead of guessing. Every answer links to the source paragraph." |
| Company Brain | "Your team spends 1.8 hours a day hunting for information — one full day per week. A Company Brain answers in seconds, source cited." + "When your best operator quits, their knowledge doesn't walk out the door." |
| Voice agents | "Small businesses miss 62% of their calls; a third of after-hours callers are ready to buy. An AI voice agent answers 100% of them." + "~$0.08/minute vs $7+ per human-handled call." |
| Lead-gen pipelines | "Leads contacted within 5 minutes are 21× more likely to qualify — and 78% of buyers pick the first responder. Your pipeline replies in under a minute, every time." |
| Email automation | "First response in 30 seconds, not 6 hours — AI triage drafts the reply, your team approves it." |
| Finance / P&L | "Close the books in 2 days, not 5+." + "A live P&L that updates itself from your bank, invoicing, and payroll feeds — see this month's margin today, not on the 15th of next month." |
| SOP automation | "Your SOPs stop being PDFs nobody reads and become checklists that execute themselves — software does steps 1–7, a human approves step 8." |
| DevOps | "Ship weekly instead of quarterly." + "A bad deploy is a 10-minute blip, not a weekend fire drill." |
| ERP | "One system of record instead of six spreadsheets — implemented in weeks on open platforms, not an 18-month rollout." |
| Custom SaaS / internal tools | "Replace $2–5k/month of per-seat subscriptions with software you own — the 20% of features you use daily, none of the 80% you pay for and ignore." |
| Business websites | "A website wired for speed-to-lead — integrated pipelines respond 59% faster and convert 37% more. The site is the first automation we build for you." |

### 5.4 CTA and form strategy

- **One primary + one secondary CTA per page, deliverable-named.** Never "Submit"/"Contact us". Sticky site-wide header CTA: **"Free automation audit"** → `/audit`.
- Page map: Home → "Book a free automation audit" / "See what we build". Service pages → "Get a fixed quote for [service]" (form pre-filled with that service) / "See how it works". Process → "Start with the paid audit — $950, credited to your build" / "Book a 15-minute fit call". Pricing → "Book a scoping call" / "Take the 60-second quiz". About → "Talk to [founder]". Blog → soft content-matched CTAs only. Thank-you → Cal.com embed "Pick your audit slot now".
- **The 3-step qualifying form** (multi-step converts 20–30% better; contact fields last):
  1. *The project* (cards, no typing): "What's eating the most time?" + tool-stack multi-select chips (Google Workspace, M365, HubSpot, Salesforce, QuickBooks/Xero, Shopify, Slack…).
  2. *The fit* (dropdowns): team size / budget band (<$1k, $1–3k, $3–10k, $10k+, not sure) / timeline.
  3. *The contact*: name, work email, company (optional phone). Submit = **"Get my automation plan."**
  - Disqualification: "<$1k + exploring" → nurture sequence, no call slot.
- **Live the pitch:** instant confirmation email, promised-and-delivered 5-minute reply, chatbot answering from our own docs. The site's own speed-to-lead is demo #1.

---

## 6. Technical Architecture Summary

### 6.1 SEO checklist (Next.js 15)

- `metadataBase` + title template in root layout; static `metadata` on static pages; `generateMetadata` + React `cache()` on `/services/[slug]`, `/work/[slug]`, `/blog/[slug]` (`params` is a Promise in v15); `generateStaticParams` everywhere — all marketing pages SSG.
- `app/sitemap.ts` + `app/robots.ts` file conventions; robots explicitly **allows GPTBot/ClaudeBot/PerplexityBot/Google-Extended** (AEO matters for an AI agency; bot-blocking is a documented competitor anti-pattern). Disallow `/api/`; `noindex` via metadata (not robots) on `/thank-you` and `/lp/*`.
- Self-canonicalizing `alternates.canonical` on every indexable page (protects against `gclid`/`utm` duplicates); enforce one host+scheme at the edge; redirects must preserve query strings.
- OG images via `ImageResponse` (`opengraph-image.tsx`), branded, per-service dynamic — **using the locked design tokens, not the purple-gradient placeholder in the research file**.
- JSON-LD as one `@graph` with stable `@id` anchors: Organization + WebSite site-wide; Service + BreadcrumbList + FAQPage per service page (FAQ rich results are retired for ordinary sites but the markup feeds AI search engines). FAQ content must be visible on-page. Only real NAP data. Validate in Rich Results Test.
- Core Web Vitals internal budgets (headroom under the 2026 thresholds): **LCP ≤ 1.8s, INP ≤ 150ms, CLS ≤ 0.05**, TTFB ≤ 0.8s, JS < 300KB gz on landing pages. Hero copy renders as static server HTML — animations enhance, never gate (no opacity-0-until-JS hero). `next/font` self-hosted, max 2 families. Animation libs dynamic-imported for below-fold sections. Explicit dimensions on all media; fixed-position consent banner.
- Ads readiness: `/privacy-policy` + `/terms` live day 1; GTM-centralized stack (GA4, Google Ads tag, Meta Pixel — via `@next/third-parties`); **Consent Mode v2 default-deny** before GTM loads (hard requirement for EEA/UK accuracy since April 2026); `generate_lead`, `whatsapp_click`, `phone_click` dataLayer events; Enhanced Conversions with hashed email after consent; message-matched `/lp/*` pages.
- Launch day: verify Search Console + Bing, submit sitemap, request indexing of money pages.

### 6.2 Security checklist

- Static headers in `next.config.ts`: HSTS (2yr, preload), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, locked-down `Permissions-Policy`, `poweredByHeader: false`.
- **CSP: allowlist variant (no nonce)** so pages stay static — `script-src 'self' https://www.googletagmanager.com …` plus Turnstile/Cal.com origins; ship `Report-Only` for week 1, then enforce. (Nonce-CSP forces dynamic rendering — wrong trade for a static marketing site.)
- Contact/lead endpoints, defense order: **rate limit → honeypot → time trap → zod validation → Turnstile siteverify → process.** In-memory sliding-window limiter (3/min contact, 30/min general) with Upstash Redis drop-in behind an env flag for serverless. Strip `\n`/`\r` from fields entering email templates. Silent-succeed on honeypot hits.
- Treat every server action as a public endpoint (zod on all inputs); secrets never `NEXT_PUBLIC_`; custom `error.tsx` (no stack traces); pin Next.js and patch promptly (CVE-2025-29927 lesson: never trust middleware alone for auth/limits).

### 6.3 Chatbot

- **Launch: fully client-side scripted decision-tree bot** (JSON flow graph → chat bubbles + quick-reply buttons). $0, instant, private, deterministic — and its jobs (service explainer, pricing shape, book-a-call, WhatsApp handoff, lead capture) are exactly where rule-based beats LLM. Brand it honestly: "ZS Assistant — instant answers, no hallucinations." Judgment about when *not* to use an LLM is a credibility signal.
- Every node exits to one of three ends: **lead captured, call booked, or WhatsApp opened.** No dead ends. Pricing node never gives a bare number — one qualifying question, then budget-band quick replies.
- Free-text goes through a `resolveIntent(text) → NodeId | 'llm-fallback'` interface; at launch the fallback offers WhatsApp + booking. **Phase 2 = config flip** to Claude Haiku 4.5 (~$15–25/mo with prompt caching, Upstash-rate-limited, system prompt server-side only, `max_tokens` capped) — and the upgrade itself becomes a blog post.
- Widget UX: 56–64px launcher bottom-right (48–56px mobile), page-aware proactive teaser after 5–10s once per session, no fake unread badges, full-screen takeover on mobile (`100dvh`, safe-area), sessionStorage transcript. A11y: dialog pattern (focus to input on open / back to launcher on close), `role="log"` + `aria-live="polite"` transcript, real `<button>` quick replies, Esc closes. Lazy-loaded (~0 KB first paint). The WhatsApp floating button merges INTO the widget menu — never two stacked floaters.

### 6.4 Lead pipeline (the dogfooding architecture)

```
Form / chatbot / newsletter / Cal.com webhook
  → Next.js server handler (zod + honeypot + time trap + rate limit [+ Turnstile])
  → self-hosted n8n Webhook (free Community Edition; Respond: Immediately; shared-secret header; URL server-side only)
      ├─ Google Sheets append (free CRM log)
      ├─ Resend email (team notify + lead auto-ack; free tier 3,000/mo, 100/day)
      └─ WhatsApp alert to team phone
  Fallback: if n8n fetch fails/times out (2s), handler sends directly via Resend — a lead is NEVER lost.
```

One webhook, many sources, each tagged with `source`. Publish the diagram on `/contact`: "This form runs on the same n8n automation we build for clients." (Internal business use is explicitly allowed by n8n's Sustainable Use License.)

### 6.5 WhatsApp

- Launch: **wa.me deep links** — `https://wa.me/<E.164-no-plus>?text=<URL-encoded prefill>` with **per-page prefill** for attribution ("Hi ZSTronics — I was reading about {service}…"); open new tab; track `whatsapp_click` as GA4 key event + Google Ads conversion. WhatsApp Business App (free) receives.
- Later: move the number to **Cloud API** when the AI-assistant showcase ships (per-message pricing since July 2025; 24h free service window; 72h free CTWA window — CTWA + auto-qualification is also a sellable client offer).

### 6.6 Booking

- **Cal.com over Calendly, decisively:** free tier has unlimited event types + webhooks (Calendly free = 1 event type), open-source/self-hostable (on-brand), and its webhooks feed the same n8n workflow.
- Free hosted plan at launch; 2–3 event types (15-min fit call, audit call, kickoff). **Element-click popup embed** (`@calcomm/embed-react`, preload via `getCalApi()`, theme matched) on every "Book a call" CTA, **plus `/book` inline-embed page as the always-works fallback** (known Next.js 15 popup quirks — pin the package version). Prefill name/email from chatbot/form context.

---

## 7. Open Decisions (with recommended defaults)

| # | Decision | Recommended default | Rationale / trigger to revisit |
|---|---|---|---|
| 1 | **Accent color** | Industrial signal orange, **#E8490F-class** (deeper/burnt — visibly distinct from Zapier #FF4F00 and n8n coral #FF6D5A) | Design research shortlist was orange / lime / cobalt; orange reads industrial-precision on the paper-blueprint base. Fallback if brand adjacency worries persist: electric cobalt. Lock in DESIGN.md before build |
| 2 | **Light vs dark base** | **Light "engineering paper" base**, dark only inside terminal/dashboard/graph panels | Counter-programming (Anthropic lesson); dark is the AI-slop reflex. Revisit only with a Linear/Raycast-fidelity dark execution budget |
| 3 | **Publish pricing?** | **Yes — bands, on `/pricing`**: workflow $2k–$6k · project $6k–$20k · software $15k+ · care from $500/mo · audit $950 credited; "ongoing cost = tool fees only ($40–$180/mo)"; fixed written quote after free audit | 85% of US competitors hide pricing — this is differentiation #1. Adjust numbers to actual cost model before launch; keep the de-risk devices regardless |
| 4 | **Paid audit price** | **$950 fixed**, 1–2 weeks, deliverable = prioritized roadmap, credited to a build started within 60 days, walk-away clause | Market range $500–$2,500; $950 is low-friction but serious. Raise as demand proves out |
| 5 | **Methodology name** | **"Audit → Blueprint → Build → Evolve"** + promise "first automation live in 30 days (or you don't pay)" | Named methodology + timeline promise is a proven productizing move; the guarantee compensates for zero case studies. Confirm founder is comfortable underwriting the guarantee |
| 6 | **Domain + entity data** | `zstronics.com`; JSON-LD `Organization` with US LLC details; add `ProfessionalService` + `areaServed` (US, UK, UAE, PK) only with defensible NAP data — research draft's Karachi address vs US LLC needs founder confirmation | Fake/mismatched NAP is a negative trust signal. Blocks schema finalization only |
| 7 | **Founder visibility** | Named founder with photo, bio, short video, "Talk to [name]" CTA on `/about` | Strongest available trust lever for a new agency in every region studied. Needs founder sign-off + assets |
| 8 | **Turnstile at launch?** | **No** — honeypot + time trap + rate limit day 1; add Turnstile the week spam appears (CSP origins pre-allowlisted so it's a drop-in) | Keeps launch zero-third-party-script; the layered chain is ready for it |
| 9 | **Blog volume at launch** | 3 teardown articles + 1 comparison (n8n vs Zapier vs Make) live on day 1; 2/month after | Empty blogs read worse than no blog; comparison content is the proven SEO asset. Don't launch the nav link with zero posts |
| 10 | **Industries pages** | Defer. Add 2–3 vertical pages only after real clients in those verticals | Thin verticalization reads as spam (geo-farm anti-pattern); revisit at 5+ case studies |
| 11 | **Smooth scrolling (Lenis)** | Out of MVP | Jank risk on low-end devices; fights reduced-motion. Revisit only post-launch with field INP data green |
| 12 | **Case-study placeholder strategy** | `/work` launches as "Proof": live demos + sample deliverables + design-partner micro-testimonials; metric-led case cards slot in as delivered | BrainBox proves a 2024-founded shop looks established with concrete numbers early — convert design partners to case studies within one quarter |

---

*Everything above is sourced from the eight research files in this directory; consult them for implementation-level detail (code samples in `seo-technical.md` and `animation-techniques.md`, per-node chatbot flows in `chatbot-integrations.md`, SVG recipes in `tool-aesthetics.md`, full copy banks in `conversion-copy.md`).*
