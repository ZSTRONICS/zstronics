# ZSTronics Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> **REQUIRED READING for every implementer:** `research/SYNTHESIS.md` (master brief), plus the project skills in `.claude/skills/` (design system, animation standards, copy rules). The eight files in `research/` hold implementation-level detail (SVG recipes, copy banks, chatbot flows, SEO code samples).

**Goal:** Build the complete ZSTronics marketing website — a multi-page, dark-first, engineering-grade site for a US-LLC AI automation agency, with 12+ custom-coded service animations, dedicated mobile pages, a scripted concierge chatbot, a dogfooded n8n lead pipeline, WhatsApp integration, and day-1 SEO/security/ads readiness.

**Architecture:** Next.js 16 App Router, all marketing routes statically generated. Desktop pages live in `app/(desktop)` and are responsive from 768px to 4K; dedicated mobile pages live in `app/m` and are served to phones via middleware **rewrite** (Google "dynamic serving" — URL never changes, SEO equity never splits). Copy/data lives in typed content modules consumed by both desktop and mobile templates (single source of truth, two layout systems). Animations are `"use client"` leaf components (GSAP timelines + Motion for React-state UI; canvas only for the knowledge graph and voice waveform). Lead capture flows through one hardened server action into a self-hosted n8n webhook with Resend direct-send fallback.

**Tech Stack:** Next.js 16.3 · TypeScript · Tailwind CSS v4 (CSS-first `@theme` tokens) · GSAP 3.13+ (`@gsap/react`) · Motion 13 (`motion/react`, LazyMotion) · Zod · Resend SDK · `geist` (Geist Sans + Geist Mono via next/font) · pnpm · Vitest (logic tests) · deployed target: any Node/CDN host (Vercel-shaped but not Vercel-locked).

## Global Constraints

These apply to EVERY task. Violations are build-stopping defects.

**Design law ("Industrial blueprint precision", dark-first):**
- Base: neutral near-black `#0B0C0E` canvas — never navy/slate-blue drift, never purple anything. One accent: signal orange `#FF5C1A` (hover `#FF7038`), small doses only (active states, data pulses, one primary CTA per viewport). Success green `#2FBF71` is reserved for execution/status semantics (ticks, "live" badges), never decoration.
- Typography: Geist Sans (display/body, ≤6 sizes) + Geist Mono (eyebrows, labels, stats, timestamps, terminal). No other families. Display tracking `-0.02em`; mono labels 12–13px, uppercase, `+0.08em` tracking.
- Structure: hairline borders `rgba(244,245,246,0.08)`, dot-grid texture ≤6% white, crosshair corner markers, 8-pt spacing scale, radius 0–4px only. Elevation by border/tone — **no glassmorphism, no glow washes, no shadow stacks, no blob/mesh gradients**.
- Layout: asymmetric/editorial. **Banned: centered hero + 3 uniform cards; emoji as icons; stock imagery; "AI-Powered" ✨ pills; uniform 12–16px radii; `transition: all`.** Cards only when they contain an interaction.
- Every interactive element ships 6 states: default / hover / focus-visible / active / disabled / loading. Focus ring: 2px accent, 2px offset — never `outline-none` without replacement.

**Copy law:** Radical specificity — every headline names a job, tool, or number. Hero headlines ≤8 words. Banned words (hard blacklist): Unlock, Unleash, Harness, Empower, Elevate, Transform, Revolutionary, Cutting-edge, State-of-the-art, Game-changer, Leverage, Utilize, Seamless, Streamline, Supercharge, Revolutionize, "Solutions" as a services noun, "In today's fast-paced world". Unowned metrics labeled "typical for this type of automation". No fabricated logos/testimonials/results. Curly quotes, `…` not `...`, `tabular-nums` on all data numbers.

**Animation law:** transform/opacity (+stroke-dashoffset) only; 150–300ms micro-interactions; GSAP timelines for choreographed demos; deterministic first paint (no `Math.random()` in render — seed by index); IntersectionObserver play/pause + `document.hidden` pause; ≤1 canvas loop running at a time; every animation honors `prefers-reduced-motion` by showing the **completed state** (never blank); canvas scenes via `next/dynamic ssr:false` with static SVG fallback; hero copy is server-rendered static HTML — animation never gates LCP. No real tool logos/mascots — original "inspired-by" compositions only; tool names in plain text.

**Performance budgets (internal, stricter than CWV):** LCP ≤ 1.8s · INP ≤ 150ms · CLS ≤ 0.05 · JS < 300KB gz on landing routes · explicit dimensions on all media · `content-visibility: auto` on below-fold sections.

**Security law:** every server action treats input as hostile (zod first); defense order on lead endpoints: rate limit → honeypot → time trap → zod → process; secrets never `NEXT_PUBLIC_`; headers set in `next.config.ts` (HSTS, nosniff, DENY, Referrer-Policy, Permissions-Policy, CSP-Report-Only allowlist week 1); `poweredByHeader: false`.

**SEO law:** every indexable page has unique `title`/`description` + self-canonical; `/thank-you` and `/lp/*` are `noindex` via metadata; JSON-LD `@graph` with stable `@id`s; robots.txt **allows** GPTBot/ClaudeBot/PerplexityBot; all marketing pages SSG (`generateStaticParams` on dynamic routes; `params` is a Promise — `await` it).

**Placeholder config:** All not-yet-confirmed business facts (WhatsApp number, phone, founder name, Cal.com username, GTM ID, n8n webhook URL) live ONLY in `src/config/site.ts`, typed, with `// CONFIRM:` comments. No fake NAP data in JSON-LD — omit address/phone from schema until confirmed. Email: `bills@midconstruction.com` as interim contact until a zstronics.com mailbox exists (`// CONFIRM:`).

**Workflow:** git repo at `e:/Personal/ZSTronics`; the Next.js app lives in `website/`. Conventional commits, commit after every task. `pnpm` only. Verification gate for every task: `pnpm typecheck && pnpm lint && pnpm build` pass clean.

---

## File Structure (locked)

```
e:/Personal/ZSTronics
├─ CLAUDE.md                        # project constitution (Task 2)
├─ .claude/skills/                  # project skills (Task 2)
│  ├─ zst-design-system/SKILL.md
│  ├─ zst-animation/SKILL.md
│  └─ zst-copy/SKILL.md
├─ .claude/agents/                  # project agents (Task 2)
│  ├─ zst-page-builder.md
│  ├─ zst-animation-engineer.md
│  └─ zst-ui-reviewer.md
├─ research/                        # (exists) research + SYNTHESIS.md
├─ docs/superpowers/plans/          # this plan
└─ website/                         # Next.js app root
   ├─ next.config.ts               # headers, redirects, poweredByHeader:false
   ├─ middleware.ts                # host canonicalization + mobile UA rewrite → /m
   ├─ src/
   │  ├─ config/site.ts            # ALL business facts, nav model, socials
   │  ├─ content/                  # typed copy/data modules (single source of truth)
   │  │  ├─ services/              # 14 × service data files + index.ts registry
   │  │  ├─ home.ts  pricing.ts  process.ts  work.ts  about.ts  faq.ts
   │  │  └─ blog/                  # 4 launch articles as typed TSX/MD modules
   │  ├─ lib/
   │  │  ├─ seo/jsonld.ts          # @graph builders (Org, WebSite, Service, FAQ, Breadcrumb)
   │  │  ├─ seo/meta.ts            # buildMetadata() helper
   │  │  ├─ rate-limit.ts          # in-memory sliding window (+ Upstash env flag)
   │  │  ├─ leads/schema.ts        # zod LeadSchema + types
   │  │  ├─ leads/action.ts        # submitLead server action (full defense chain)
   │  │  └─ device.ts              # UA regex (shared by middleware)
   │  ├─ components/
   │  │  ├─ ui/                    # Button, Eyebrow, SectionHeading, Crosshair, GridBg,
   │  │  │                         # StatusStrip, Ticker, FaqItem, LogoMark, ...
   │  │  ├─ layout/                # Header, Footer, MobileHeader, MobileFooter, SkipLink
   │  │  ├─ motion/                # tokens.ts (easings/durations), Reveal, Counter,
   │  │  │                         # useReducedMotionSafe, useInViewOnce, LazyMotionProvider
   │  │  ├─ animations/            # the 12 service demos (each a folder w/ index.tsx)
   │  │  ├─ chatbot/               # flow.ts (graph), engine.ts, Widget.tsx, bubbles
   │  │  └─ forms/                 # AuditForm (3-step), ContactForm, fields
   │  ├─ app/
   │  │  ├─ layout.tsx  globals.css  sitemap.ts  robots.ts  not-found.tsx
   │  │  ├─ opengraph-image.tsx    # + per-service via [slug]/opengraph-image.tsx
   │  │  ├─ (desktop)/             # responsive 768px→4K
   │  │  │  ├─ page.tsx  services/  pricing/  process/  work/  about/
   │  │  │  ├─ audit/  book/  contact/  blog/  thank-you/
   │  │  │  ├─ lp/[campaign]/  privacy-policy/  terms/
   │  │  ├─ m/                     # dedicated mobile pages (same route names)
   │  │  │  └─ [ ...mirrors every desktop route ]
   │  │  └─ api/lead/route.ts     # POST fallback for non-JS + chatbot
   │  └─ test/                     # vitest: rate-limit, schema, flow-engine, jsonld
   └─ public/                      # favicons, manifest, og fallback
```

**Content module contract (the DRY backbone — desktop AND mobile templates consume these):**

```ts
// src/content/services/types.ts
export interface ServiceContent {
  slug: string;                 // 'n8n-automation'
  name: string;                 // 'n8n Workflow Automation'
  navLabel: string;             // 'n8n Automation'
  cluster: 'automate-operations' | 'talk-to-customers' | 'know-everything' | 'build-and-run';
  heroH1: string;               // keyword H1 with a number, ≤8 words core claim
  heroSub: string;              // mechanism + proof
  animation: 'workflow' | 'email' | 'agents' | 'brain' | 'devops' | 'voice'
           | 'funnel' | 'pnl' | 'chatbot' | 'terminal' | 'grafana' | 'dogfood';
  problem: { heading: string; body: string[] };          // problem framing
  build: { heading: string; items: { title: string; body: string; tools: string[] }[] };
  roiMath: { line: string; note: string };               // "10 hrs/wk × $40 × 52 = $20,800/yr…"
  process: { step: string; deliverable: string; week: string }[];
  faq: { q: string; a: string }[];                       // feeds FAQPage JSON-LD (visible on page)
  cta: { primary: string; secondary: string };           // "Get a fixed quote for …"
  meta: { title: string; description: string };
}
```

---

### Task 0: Repo + Scaffold

**Files:** Create `website/` via create-next-app; root `.gitignore`; git init at repo root.

**Steps:**
- [ ] `git init` at `e:/Personal/ZSTronics`; root `.gitignore` covering `node_modules`, `.next`, `.env*`
- [ ] `pnpm create next-app@latest website` — TypeScript ✓, Tailwind ✓, App Router ✓, ESLint ✓, `src/` dir ✓, no Turbopack surprises left default
- [ ] `pnpm add gsap @gsap/react motion zod resend geist` ; `pnpm add -D vitest @vitejs/plugin-react`
- [ ] Add scripts: `"typecheck": "tsc --noEmit"`, `"test": "vitest run"`
- [ ] Verify: `pnpm build` passes on the pristine scaffold
- [ ] Commit `chore: scaffold next 16 app with gsap/motion/zod/resend`

### Task 1: Design tokens + global styles + root layout

**Files:** `website/src/app/globals.css`, `website/src/app/layout.tsx`, `website/src/config/site.ts`

Tailwind v4 CSS-first tokens (Tier 1+2 in `@theme`):

```css
@import "tailwindcss";
@theme {
  --color-canvas: #0B0C0E;         --color-surface: #101214;
  --color-raised: #16181B;         --color-panel: #0D1117;
  --color-ink: #F4F5F6;            --color-ink-muted: #9BA1A6;
  --color-ink-subtle: #6A7075;
  --color-line: rgba(244,245,246,0.08);
  --color-line-strong: rgba(244,245,246,0.16);
  --color-accent: #FF5C1A;         --color-accent-hover: #FF7038;
  --color-ok: #2FBF71;  --color-warn: #E5A50A;  --color-err: #E5484D;
  --font-sans: var(--font-geist-sans);  --font-mono: var(--font-geist-mono);
  --radius-sharp: 2px;  --radius-panel: 4px;
  --ease-out-industrial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-inout-industrial: cubic-bezier(0.65, 0, 0.35, 1);
}
```

Plus in `globals.css`: `color-scheme: dark` on `:root`; `::selection` accent; `.dot-grid` utility (radial-gradient dots 20px, 5% white); `.hairline-t/b` utilities; `.mono-label` (mono 12px uppercase tracking); focus-visible ring defaults; `@media (prefers-reduced-motion: reduce)` global kill-switch for CSS loops; `content-visibility` utility.

**Steps:**
- [ ] Write tokens + utilities in `globals.css` exactly as above (extend, don't trim)
- [ ] Root `layout.tsx`: Geist fonts via `geist/font/sans` + `geist/font/mono` variables; `<meta name="theme-color" content="#0B0C0E">`; `metadataBase` from `site.ts`; title template `"%s · ZSTronics"`; SkipLink; `lang="en"`
- [ ] `src/config/site.ts`: name, legal name ("ZSTronics LLC"), url `https://zstronics.com`, email, `whatsappNumber: '15551234567' // CONFIRM:`, `calUsername // CONFIRM:`, `gtmId: null // CONFIRM:`, nav model (desktop + mobile), footer link groups, social handles
- [ ] Verify build; commit `feat: design tokens, fonts, root layout, site config`

### Task 2: Project context — CLAUDE.md, skills, agents

**Files:** `CLAUDE.md`, `.claude/skills/zst-design-system/SKILL.md`, `.claude/skills/zst-animation/SKILL.md`, `.claude/skills/zst-copy/SKILL.md`, `.claude/agents/zst-page-builder.md`, `.claude/agents/zst-animation-engineer.md`, `.claude/agents/zst-ui-reviewer.md`

- `CLAUDE.md`: project purpose, commands (`pnpm dev/build/typecheck/lint/test` in `website/`), architecture map (content modules → desktop+mobile templates; middleware rewrite model), pointers to skills + SYNTHESIS.md, global constraints digest.
- `zst-design-system`: the full Design law + exact tokens + banned-pattern blacklist + 6-state component contract.
- `zst-animation`: the full Animation law + per-technique recipes distilled from `research/animation-techniques.md` + `research/tool-aesthetics.md` (bezier formula, pathLength trick, rAF-in-refs rules, reduced-motion pattern).
- `zst-copy`: tone rules, banned-word blacklist + replacements, all per-service value props, metric families with "typical" labeling rule.
- Agents (frontmatter `name`, `description`, `tools`): page-builder (builds routes from content modules; must load the 3 skills), animation-engineer (builds `components/animations/*`), ui-reviewer (read-only; reviews against skills + Web Interface Guidelines; outputs `file:line` findings).

**Steps:**
- [ ] Write all 7 files; each skill ends with a "reject if" checklist an agent can self-apply
- [ ] Commit `docs: project constitution, skills, agent definitions`

### Task 3: Motion system + UI primitives

**Files:** `src/components/motion/*`, `src/components/ui/*`, `src/test/motion.test.ts` (where logic exists)

**Interfaces (later tasks rely on exactly these):**
```ts
// motion/tokens.ts
export const DUR = { fast: 0.15, base: 0.2, slow: 0.3, demo: 0.6 };
export const EASE = { out: [0.22, 1, 0.36, 1], inOut: [0.65, 0, 0.35, 1] };
export const easeCss = { out: 'cubic-bezier(0.22,1,0.36,1)', inOut: 'cubic-bezier(0.65,0,0.35,1)' };
// motion/useReducedMotionSafe.ts → boolean (SSR-safe, defaults false pre-hydration)
// motion/useInViewOnce.ts → [ref, inView] (IO, fires once, 0.35 threshold default)
// motion/Reveal.tsx  <Reveal delay?> — 16px translate-y + fade, stagger via delay
// motion/Counter.tsx <Counter to format? play> — spring counter, tabular-nums, fires once in view, reduced-motion = final value instantly
// ui/Button.tsx  variant: 'primary' | 'ghost' | 'mono'  — all 6 states, focus ring, loading spinner
// ui/Eyebrow.tsx — mono-label with leading "▸" glyph
// ui/SectionHeading.tsx — eyebrow + h2 (balance-wrapped) + optional lede, left-aligned
// ui/Crosshair.tsx — corner tick marks for section frames
// ui/GridBg.tsx — dot-grid backdrop layer (pure CSS, aria-hidden)
// ui/StatusStrip.tssx — mono telemetry row: "SYS 99.9% · 14 SERVICES · US LLC · …"
// ui/LogoMark.tsx — original SVG: 2px-stroke rounded-square node + "ZS" mono + wordmark "ZSTRONICS"
```

**Steps:**
- [ ] Implement all files above; every interactive element passes the 6-state contract
- [ ] `LazyMotionProvider` wrapping `domAnimation` features; export `m` usage convention
- [ ] Vitest: `useInViewOnce` fallback logic + Counter formatting (`Intl.NumberFormat`)
- [ ] Verify build + tests; commit `feat: motion system and ui primitives`

### Task 4: Header, Footer, section system (desktop)

**Files:** `src/components/layout/Header.tsx`, `Footer.tsx`, `SkipLink.tsx`

- Header: logo left; center nav (Services ▾ mega-panel grouped by 4 clusters, Process, Work, Pricing, About, Blog); right: mono ghost "WhatsApp" + primary CTA **"Free automation audit"** → `/audit`. Hairline bottom border; backdrop blur NONE (solid canvas at 98% opacity). Active route: accent underline slide. Full keyboard support: mega-panel opens on Enter/Space, closes Esc, arrow-navigable, focus trapped while open.
- Footer: 4 link columns (Services cluster-grouped, Company, Resources, Legal) + mono status strip ("ZSTronics LLC · Registered in USA · —" + email + WhatsApp) + n8n/tools plain-text credibility line + "Built on our own stack: this site's forms run on n8n" note.

**Steps:**
- [ ] Implement all three; wire into `(desktop)` layout (`app/(desktop)/layout.tsx` renders Header/Footer around children)
- [ ] Verify keyboard walk (tab order, Esc) manually via dev server; build; commit `feat: desktop shell`

### Task 5: Middleware (mobile rewrite + host canonicalization) + security headers

**Files:** `website/middleware.ts`, `src/lib/device.ts`, `next.config.ts`, `src/test/device.test.ts`

```ts
// lib/device.ts
const MOBILE_RE = /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile.*Firefox|Opera Mini/i;
const TABLET_RE = /iPad|Android(?!.*Mobile)|Tablet/i;
export const isPhone = (ua: string) => MOBILE_RE.test(ua) && !TABLET_RE.test(ua);
```

Middleware behavior (matcher excludes `_next`, `api`, files with extensions):
1. Enforce canonical host+scheme (redirect `www.` → apex, preserve query).
2. If path starts with `/m` and UA is NOT phone → 307 redirect to the path minus `/m` (desktop users never see /m URLs).
3. If UA IS phone and path doesn't start with `/m` → **rewrite** to `/m${pathname}` (URL unchanged) + response header `Vary: User-Agent`.
4. Tablets and desktops fall through to `(desktop)` routes.

`next.config.ts` headers(): HSTS `max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Content-Security-Policy-Report-Only` allowlist (`'self'`, GTM, Cal.com, Turnstile origins pre-listed), `poweredByHeader: false`.

**Steps:**
- [ ] Write device.ts + vitest table test (iPhone ✓, iPad ✗, Pixel phone ✓, Android tablet ✗, desktop Chrome ✗)
- [ ] Write middleware with the 4 rules; write next.config headers
- [ ] Temporary probe: `app/m/page.tsx` placeholder ("mobile home") to prove rewrite; `curl -A "iPhone..." localhost:3000/` returns mobile markup with unchanged URL; remove nothing (Task 13 replaces placeholder)
- [ ] Build; commit `feat: mobile dynamic-serving middleware and security headers`

### Task 6: Lead pipeline (rate limit → n8n → Resend fallback)

**Files:** `src/lib/rate-limit.ts`, `src/lib/leads/schema.ts`, `src/lib/leads/action.ts`, `src/app/api/lead/route.ts`, `src/test/rate-limit.test.ts`, `src/test/lead-schema.test.ts`

- `rate-limit.ts`: sliding-window in-memory `Map<ip, timestamps[]>`, `limit(key, max, windowMs)`, periodic sweep; `UPSTASH_REDIS_REST_URL` env flag switches implementation later (interface stable).
- `schema.ts`: `LeadSchema` zod — `name`, `email` (work-email format), `company?`, `phone?`, `service?` (enum of 14 slugs), `pain?`, `stack?: string[]`, `teamSize?`, `budget?: '<1k'|'1-3k'|'3-10k'|'10k+'|'unsure'`, `timeline?`, `message?`, `source` (enum: audit/contact/chatbot/lp), plus `website` honeypot (must be empty) and `startedAt` (epoch ms; reject < 3s fill time as bot, silently succeed).
- `action.ts` (`'use server'`): defense chain exactly — rate limit (3/min per IP via headers) → honeypot silent-succeed → time trap silent-succeed → zod parse → strip `\n\r` from all strings → POST to `process.env.N8N_WEBHOOK_URL` with `x-zst-secret` header and 2s AbortController timeout → on failure, send directly via Resend to team inbox → always fire lead-ack email template → return `{ok: true}` | `{ok: false, errors}`. Never throws to client.
- `api/lead/route.ts`: same chain for chatbot/no-JS POSTs.

**Steps:**
- [ ] Write rate-limit + vitest (window expiry, per-key isolation, burst rejection)
- [ ] Write schema + vitest (honeypot, time trap, budget enum, header-injection strip)
- [ ] Write action + route; `.env.example` with `N8N_WEBHOOK_URL`, `N8N_SHARED_SECRET`, `RESEND_API_KEY`, `LEAD_INBOX`
- [ ] Build + tests; commit `feat: hardened lead pipeline with n8n dogfood + resend fallback`

### Task 7: Signature animation — n8n-style WorkflowCanvas

**Files:** `src/components/animations/workflow/index.tsx` (+ `nodes.ts` layout data)

The homepage hero centerpiece and `/services/n8n-automation` demo. Inline SVG, fixed viewBox 960×420, authenticity tells (all 8): dot-grid canvas, half-pill trigger node ("New lead · Webhook"), five ~100px rounded-square (radius 8 inside the canvas is authentic to n8n — canvas is the one place tool-authentic radii override site radii) nodes with invented glyphs and labels BELOW ("Qualify · Claude", "CRM upsert", "Draft reply", "Notify · WhatsApp"), 2px bezier connectors `M x1,y1 C x1+d,y1 x2-d,y2 x2,y2` with `d = max(40, 0.5·|x2−x1|)`, one branch, "12 items" pill on an edge, one yellow sticky note ("← runs every 5 min"), `+` stubs. GSAP master timeline via `useGSAP`: connectors draw in (pathLength trick, no getTotalLength) → trigger pulses → data-dot travels each edge (MotionPath) → node border lights accent → green corner tick pops (scale 0→1.15→1) → loop `repeatDelay: 1.8`. Plays immediately on load (hero = above fold, never scroll-gated). Reduced motion: full pipeline rendered complete with all ticks green, no timeline. `role="img"` + aria-label "Animated diagram of an n8n-style lead-routing workflow executing".

**Steps:**
- [ ] Implement node layout data + SVG scene + timeline exactly per above and `research/tool-aesthetics.md` recipes
- [ ] Verify 60fps in dev tools performance panel; reduced-motion snapshot via devtools emulation
- [ ] Build; commit `feat: signature n8n-style workflow animation`

### Task 8: Animation fleet A — SVG timelines

**Files:** `src/components/animations/{email,devops,funnel,grafana,dogfood}/index.tsx`

Per SYNTHESIS §4 rows 2, 5, 7, 11, 12 — each an inline-SVG GSAP timeline, IO-gated (`useInViewOnce` → play; pause offscreen), reduced-motion complete-state. Email: 4-stage pipeline, 3 staggered envelopes. DevOps: commit→build→test→deploy with terminal log panel beneath (line-fade, no per-char typing); every 3rd loop a red test self-heals. Funnel: 20 pooled dots, honest drop-offs, booked-meeting stack. Grafana panel: dark `#111217` frame, series in `#7EB26D/#EAB839/#EF843C`, big stat counts up. Dogfood: form→n8n→Sheets/Resend/WhatsApp fan-out, one traveling dot, marching-ants edges.

**Steps:**
- [ ] Build all five as independent folders with a shared `AnimFrame` wrapper (panel chrome + IO gating + reduced-motion switch) added to `animations/shared.tsx`
- [ ] Build; visual check each at `/dev/anim` scratch route (delete before Task 15); commit per component

### Task 9: Animation fleet B — DOM/hybrid + canvas

**Files:** `src/components/animations/{agents,pnl,chatbot-demo,terminal,voice,brain}/index.tsx`

Per SYNTHESIS §4 rows 3, 6, 8, 9, 10 + row 4: Agents (Motion `AnimatePresence` task cards flying to SVG agent avatars, dashoffset progress rings, seeded durations). P&L (DOM ledger, `tabular-nums`, counters via `useMotionValue` + `Intl.NumberFormat`, two amber mismatches re-tick corrected, "−$1,240 found" badge; plays ONCE with replay button). Chatbot-demo (SSR'd full transcript for SEO; client replays with typing dots, quick-reply chips, one action card "✓ Order #8412 refunded"). Terminal (chrome + 40ms/char typing, steps(1) cursor, generic prompts). Voice (canvas sine ribbon `y = Σ Aᵢ·sin(kᵢx+ωᵢt)·env(x)`, 3 layers, amplitude states listen/user/agent + transcript lines; `next/dynamic ssr:false`, static SVG fallback). Brain (canvas + hand-rolled d3-force: manyBody −80, link 50, collide, alphaTarget 0.02; ~120 pooled nodes, 4 labeled color clusters SOPs/Clients/Automations/Knowledge, roaming focus dims rest to ~18%, new node spawns every ~2s from Docs/Slack/Email sources; DPR cap 2; frozen settled layout on reduced motion).

**Steps:**
- [ ] Build each; brain + voice behind `next/dynamic ssr:false` with static fallbacks; enforce single-running-canvas rule via a tiny shared `canvasArbiter` (module-level active-loop token checked by both)
- [ ] Vitest for `canvasArbiter` token logic
- [ ] Build; commit per component

### Task 10: Content modules — all copy

**Files:** `src/content/**` (14 service files + registry + home/pricing/process/work/about/faq + 4 blog articles)

Source material: SYNTHESIS §5.3 value props verbatim as heroes, §2 sitemap page briefs, `research/conversion-copy.md` copy banks, §1.4 trust plan. Blog day-1: three teardowns ("How we'd automate invoice intake for a 10-person contractor", "The email-triage build we install most often", "SOPs that execute themselves: a checklist teardown") + "n8n vs Zapier vs Make: what we actually deploy and when". Every article ≥1,200 words, specific, tool-named, with one diagram slot. All copy obeys the banned-word blacklist; every service file passes the `ServiceContent` type.

**Steps:**
- [ ] Write registry + 14 service modules (FAQ 4–6 real questions each)
- [ ] Write page modules + 4 full articles
- [ ] Grep gate: `grep -riE "unlock|unleash|harness|empower|elevate|transform|seamless|streamline|leverage|game-chang|cutting-edge|revolutioniz" src/content` returns ZERO hits
- [ ] Typecheck; commit `content: full copy system`

### Task 11: Desktop pages — core

**Files:** `app/(desktop)/page.tsx` (Home), `services/page.tsx`, `services/[slug]/page.tsx`, `pricing/`, `process/`, `work/`, `about/`

Home narrative order (SYNTHESIS §2): asymmetric hero (left: H1 "Your busywork, running itself." class claim ≤8 words + qualifier "For US businesses doing $1M–$50M" + dual CTA; right: WorkflowCanvas) → mono status strip → problem framing → Audit→Blueprint→Build→Evolve methodology rail with 30-day promise → services grid by 4 clusters (varied-cell bento, hairline borders) → proof strip (demo links + honest "founded 2026 — our demos are our case studies" line) → pricing teaser bands → FAQ (5) → audit CTA panel. Service template per §2: H1 → demo animation → problem → what-we-build (tools named) → ROI math block → mini process → FAQ → prefilled CTA. `/pricing`: the bands + de-risk devices + "ongoing cost = tool fees only ($40–$180/mo)" + FAQ. `/process`: week-by-week rail, per-step deliverables, walk-away clause, "What automation cannot fix" honesty section, Grafana panel at Evolve. `/work`: Proof framing (demos, sample deliverables, design-partner slots). `/about`: founder-forward layout with `// CONFIRM:` placeholders clearly marked for name/photo/video, "what we refuse to do" list.

**Steps:**
- [ ] Home; `generateStaticParams` + `generateMetadata` (awaited params) on `[slug]`; all 7 page groups
- [ ] Each page: unique metadata via `buildMetadata()`, one primary CTA per viewport, Reveal-staggered sections
- [ ] Build (all SSG, zero dynamic warnings); commit per page group

### Task 12: Desktop pages — conversion + system

**Files:** `audit/page.tsx` + `src/components/forms/AuditForm.tsx`, `book/`, `contact/` + `ContactForm`, `thank-you/`, `blog/page.tsx` + `blog/[slug]/page.tsx`, `lp/[campaign]/page.tsx`, `privacy-policy/`, `terms/`, `not-found.tsx`

AuditForm: 3 steps exactly per §5.4 (project cards + stack chips → fit dropdowns incl. budget band → contact; submit "Get my automation plan."); client state, zod per-step, progress indicator, back navigation, `<1k + exploring` routes to nurture message (no call slot); posts to `submitLead`. Contact: short variant + dogfood diagram + WhatsApp + email. Book: Cal.com inline embed placeholder wired to `site.calUsername` with graceful "embed unavailable → wa.me + email" fallback block. `lp/[campaign]`: static params `['n8n-automation','ai-chatbots','voice-agents','email-automation']`, stripped nav (logo + one CTA), message-matched H1 from a campaign map, `noindex`. Thank-you: `noindex`, booking embed + one teardown link. Legal: real GDPR/CCPA-aware policy text naming actual processors (Resend, Cal.com, GTM/GA4, WhatsApp, self-hosted n8n), effective-date stamped.

**Steps:**
- [ ] Build all; forms fully keyboard-operable, labels visible, errors inline + focus-first-error, `autocomplete` correct
- [ ] 404: mono "ROUTE NOT FOUND" + audit CTA
- [ ] Build; commit per group

### Task 13: Chatbot widget ("ZS Assistant")

**Files:** `src/components/chatbot/{flow.ts,engine.ts,Widget.tsx,MessageList.tsx,QuickReplies.tsx}`, `src/test/flow-engine.test.ts`

Flow graph per `research/chatbot-integrations.md`: typed `FlowNode` map — welcome → {services explainer (per-cluster → per-service summary + link), pricing (one qualifying question → budget-band chips → band answer + scoping CTA), book-a-call (Cal.com), WhatsApp handoff (wa.me with page-aware prefill), lead capture (mini-form in-widget → `/api/lead`, source `chatbot`)}. Every node exits to lead/booking/WhatsApp — the engine test asserts **no dead ends** (graph reachability). Free text → `resolveIntent(text)` keyword table → node | `llm-fallback` node (offers WhatsApp + booking; Phase-2 config flip documented in code comment). UX: 60px launcher bottom-right (52px mobile), page-aware proactive teaser once/session after 8s, sessionStorage transcript, mobile full-screen `100dvh` + safe-area, lazy-loaded via dynamic import on first idle (~0KB first paint). A11y: `role="dialog"` labeled, focus to input on open/launcher on close, Esc closes, `role="log"` + `aria-live="polite"`, real `<button>` chips. Honest tagline: "Instant answers — no hallucinations." WhatsApp floating action merges INTO the widget (single floater rule).

**Steps:**
- [ ] flow.ts + engine.ts + reachability vitest (every node reaches a terminal; every terminal is lead/book/whatsapp)
- [ ] Widget UI + integration in both layouts
- [ ] Build + tests; commit `feat: ZS Assistant scripted concierge widget`

### Task 14: SEO layer

**Files:** `src/lib/seo/{meta.ts,jsonld.ts}`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `app/(desktop)/services/[slug]/opengraph-image.tsx`, JSON-LD injection in layouts/pages

- `jsonld.ts`: `@graph` builders with stable `@id`s (`https://zstronics.com/#org`, `#website`); Organization (name, url, logo, email, sameAs; NO address/phone until confirmed), WebSite, Service+Breadcrumb+FAQPage per service page (FAQ mirrors visible on-page content only), BlogPosting per article.
- `sitemap.ts`: all indexable routes with real `lastModified`; excludes `/m`, `/thank-you`, `/lp/*`, `/api`.
- `robots.ts`: allow all + explicit GPTBot/ClaudeBot/PerplexityBot/Google-Extended allows; disallow `/api/`; sitemap ref. (`/m` NOT disallowed — it 307s desktop bots; phones legitimately index via rewrite.)
- OG images via `ImageResponse`: canvas-dark frame, hairline grid, mono eyebrow, service name in Geist Sans bold, orange accent tick — matches locked tokens.

**Steps:**
- [ ] Implement all; inject `@graph` script in root layout + per-page fragments
- [ ] Validate one service page's JSON-LD structure against schema.org types in a vitest snapshot
- [ ] `pnpm build` then check `/sitemap.xml`, `/robots.txt` output; commit `feat: seo layer`

### Task 15: Dedicated mobile pages (`app/m/*`)

**Files:** `app/m/layout.tsx` (MobileHeader: logo + hamburger sheet + persistent bottom CTA bar "Audit · WhatsApp"; MobileFooter compact), `app/m/**` mirroring every desktop route; `src/components/animations/*/mobile.tsx` light variants where needed

Rules: same content modules (zero copy duplication); single-column purpose-built layouts, thumb-reachable CTAs, 44px+ targets, `100dvh` heroes, no mega-panel (accordion sheet), animations replayed in mobile-tuned viewBoxes (workflow canvas vertical 360×520 variant; brain node count 60; voice ribbon shorter). Blog + legal read as clean single columns. Canonical of every `/m/*` page = its desktop URL (belt-and-braces; desktop UAs are redirected anyway).

**Steps:**
- [ ] Mobile layout shell + bottom CTA bar; replace Task 5 placeholder
- [ ] All routes mirrored; audit/contact forms single-column with `inputmode`/`autocomplete` correct
- [ ] Verify: dev server with iPhone UA renders `/` as mobile (URL unchanged), desktop UA hitting `/m/pricing` 307s to `/pricing`
- [ ] Build; commit `feat: dedicated mobile pages`

### Task 16: Analytics + consent (config-gated)

**Files:** `src/components/consent/ConsentBanner.tsx`, GTM loader in root layout (renders ONLY when `site.gtmId` set)

Consent Mode v2 default-deny before GTM; fixed-position banner (no CLS); `generate_lead`, `whatsapp_click`, `phone_click` dataLayer events wired in forms/links; events no-op cleanly when GTM absent.

**Steps:**
- [ ] Implement banner + event helpers; wire events; build; commit `feat: consent-gated analytics scaffold`

### Task 17: Review + verification gate

- [ ] `pnpm typecheck && pnpm lint && pnpm test && pnpm build` — zero errors
- [ ] Banned-word grep (Task 10 gate) across `src/` — zero hits
- [ ] web-design-guidelines audit (fetch fresh rules; run against `src/components` + `src/app`) — fix all findings
- [ ] react-best-practices + composition-patterns skill audits — fix confirmed findings
- [ ] Playwright smoke: home renders, hero visible pre-JS, mobile rewrite works, audit form 3-step happy path, chatbot opens/keyboard-navigates, 404
- [ ] Lighthouse (or equivalent) on `/`: LCP ≤1.8s, CLS ≤0.05, JS budget check
- [ ] Final commit `chore: launch-ready verification pass`

## Execution Strategy

Foundation sequentially inline (Tasks 0–7 — shared contracts everything depends on), then parallel Workflow fan-out: animation fleet (Tasks 8–9, one agent per animation), content (Task 10, agents per cluster), pages (Tasks 11–12 after 10), chatbot/SEO (13–14), mobile (15) — each agent loads the three project skills; ui-reviewer agents verify each batch before integration. Tasks 16–17 inline.

## Self-Review (completed)

Spec coverage: all 13 user requirements mapped (multi-page ✓ sitemap §2; animations ✓ T7–9; mobile dedicated ✓ T5+T15; ads ✓ T12 lp + T16; SEO ✓ T14; forms ✓ T6+T12; chatbot ✓ T13; WhatsApp ✓ T13+site.ts; sitemap ✓ T14; security/rate-limit ✓ T5–6; no-AI-vibe ✓ Design law; wow factor ✓ T7–9; header/footer ✓ T4). Type consistency: `ServiceContent.animation` enum ↔ Task 8/9 component keys ↔ registry verified. Open items intentionally in `site.ts` as `// CONFIRM:` (WhatsApp number, founder identity, Cal.com username, GTM ID, pricing final numbers, domain email).
