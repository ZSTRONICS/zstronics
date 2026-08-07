# Engineering-Paper Page Recomposition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recompose all remaining ZSTronics page files from generic card-stacks into the "engineering paper" document language, so the site reads as a technical document rather than a re-pigmented brochure.

**Architecture:** The design law, tokens, and document affordances already exist and ship (commit `41ffaa3`). Pages currently render in the correct palette, type scale, and radius because everything routes through Tailwind v4 `@theme` tokens — but their *composition* is still bordered-card grids. Each task converts one surface's composition using the affordances already defined in `globals.css`. No task adds tokens, changes copy, or touches content modules.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`), TypeScript, Vitest. Dual page trees: `src/app/(desktop)` and `src/app/m` (phone UA rewrite via `src/proxy.ts`).

## Global Constraints

Every task's requirements implicitly include this section. Values are copied verbatim from `.claude/skills/zst-design-system/SKILL.md` — read that file before writing any JSX.

- **Read first, every task:** `.claude/skills/zst-design-system/SKILL.md` (the design law) and `.claude/skills/zst-copy/SKILL.md` (only to avoid breaking copy rules — you are not writing copy).
- **The brand system is final and client-delivered:** `website/design_handoff_zstronics_brand/` (README.md + tokens.css), 2C Pinwheel direction. Never invent or substitute a value.
- **Tokens only, never raw hex or px.** `brand` `#1B4DB1` Signal Blue (**one primary action per screen**) · `brand-deep` `#143A86` · `brand-light` `#5B8AE0` (dark grounds only) · `ground` `#F3F2F2` · `ground-alt` `#E6E4E2` · `ink` `#201E1D` · `ink-soft` `#4A4744` · `muted` `#8A8681` · `line` `#D6D4D2` · `alert` `#EC3013` (negative/overdue/failure ONLY).
- **Archivo only. There is no monospace face.** Labels use `.label` (11px/700, +0.22em, uppercase). Numbers carry `.tnum`.
- **Radius 0 everywhere** — inputs, buttons, avatars, images, chips. No exceptions.
- **Rules:** 2px `ink` between sections and around framed regions (`.rule-t`, `.rule-b`, `.rule-frame`); 1px `line` between rows inside a card (`.hairline-*`, `.spec-row`). Card grids use `.ink-grid` (2px gap over ink, so the ink IS the rule) — **never `divide-x`/`divide-y`**, which misfire on wrapped rows.
- **Padding scale 16 / 24 / 40 / 64px.** Everything flush left, including button labels. Nothing centered.
- **Banned, each alone a defect:** any `shadow-*` · any border radius · gradients · glassmorphism · glow · a second accent · green as success · red used decoratively · purple/indigo/cyan · monospace type · emoji as icons · centered layouts · `divide-x`/`divide-y` for card grids · `transition: all` · transforms on hover · scroll-triggered fade-ins · spinners (loading is `.mark-pulse`) · colour photography (B&W only, `.bw-photo`) · stock imagery · fake logo walls.
- **Cards ONLY when they contain a user interaction.** If removing the frame does not hurt an interaction, it is a row — `.spec-row` or an `.ink-grid` cell.
- **6 designed states on every interactive element:** default / hover / focus-visible / active / disabled / loading. Focus = 2px accent ring at 2px offset. Never `outline-none` without a replacement.
- **Hit targets:** ≥44px on `/m` pages (`min-h-11`), ≥24px desktop.
- **DO NOT CHANGE ANY USER-FACING COPY.** All strings come from `src/content/**`, which is the single source of truth. This is a layout task. If a string looks wrong, report it — do not edit it.
- **DO NOT edit** `src/app/globals.css`, `.claude/skills/**`, `src/content/**`, or any file owned by another task. If you need a document affordance that does not exist, report it in your report file and use the closest existing one.
- **Available document affordances** (defined in `globals.css`, use these): `.graph-grid` · `.paper-frame` · `.fig-label` (wrap the number in `<b>`) · `.screen-frame` · `.margin-note` · `.spec-row` · `.rule-strong` · `.section-band` with `--left`/`--right`/`--center` · `.hairline-t` / `.hairline-b` · `.mono-label` · `.tnum` · `tracking-display`.
- **Accessibility:** WCAG 2.2 AA minimum. Decorative layers are `aria-hidden`. Heading order never skips a level.
- **Verification gate, every task:** `pnpm typecheck && pnpm lint && pnpm test && pnpm build` must all pass from `website/`. All 71 existing tests must still pass — do not modify tests to make them pass.
- **Commit** at the end of each task with a conventional-commit message.

## The Six Conversion Rules

These are the mechanical transformation this plan applies. Every task uses them.

1. **Card → row.** A `border border-line bg-ground p-4` block wrapping non-interactive content becomes a `.spec-row` inside a `border-t border-line` list, or a cell in an `.ink-grid`. Keep the card only when the whole block is a link or contains a control.
2. **Gap → rule.** A section separated from its neighbour only by `mt-12` gains `.rule-t` (2px ink). Rules divide sections; whitespace alone does not.
3. **Figure numbering.** Every diagram, animation, or `AbstractScene` gets a `.fig-label` caption directly beneath it: `FIG. <b>04</b> — LEAD PIPELINE`. Number sequentially per page, starting at 01.
4. **Margin column.** Asides, caveats, honesty copy, reference figures, and "what this does not fix" content become `.margin-note` (2px accent left rule).
5. **Tabular data.** Label+value pairs — stats, deliverables, pricing bands, process weeks — become ruled rows with `tnum` on every numeral. Right-align numeric columns where there is more than one.
6. **Asymmetry.** Left-aligned heading with the artifact to its right; a margin column on wide viewports. Never a centered symmetric stack of three equal cards.

---

## File Structure

Every task below owns its files exclusively. No two tasks touch the same file, so fix-loop rounds can never collide.

| Task | Files owned |
|---|---|
| 1 | `website/src/components/pages/ServiceDetail.tsx` |
| 2 | `website/src/app/(desktop)/page.tsx`, `website/src/app/m/page.tsx` |
| 3 | `website/src/app/(desktop)/pricing/page.tsx`, `website/src/app/m/pricing/page.tsx`, `website/src/app/(desktop)/process/page.tsx`, `website/src/app/m/process/page.tsx` |
| 4 | `website/src/app/(desktop)/work/page.tsx`, `website/src/app/m/work/page.tsx`, `website/src/app/(desktop)/about/page.tsx`, `website/src/app/m/about/page.tsx` |
| 5 | `website/src/app/(desktop)/services/page.tsx`, `website/src/app/m/services/page.tsx`, `website/src/app/(desktop)/audit/page.tsx`, `website/src/app/m/audit/page.tsx`, `website/src/app/(desktop)/contact/page.tsx`, `website/src/app/m/contact/page.tsx` |
| 6 | `website/src/app/(desktop)/blog/page.tsx`, `website/src/app/(desktop)/blog/[slug]/page.tsx`, `website/src/app/m/blog/page.tsx`, `website/src/app/m/blog/[slug]/page.tsx`, `website/src/components/pages/BlogBlocks.tsx`, `website/src/app/lp/[campaign]/page.tsx`, `website/src/app/m/lp/[campaign]/page.tsx` |
| 7 | `website/src/components/layout/Footer.tsx`, `website/src/components/layout/MobileHeader.tsx`, `website/src/components/layout/MobileBottomBar.tsx`, `website/src/components/forms/fields.tsx`, `website/src/components/ui/AbstractScene.tsx`, `website/src/components/ui/ClusterAbstract.tsx` |

---

### Task 1: ServiceDetail template

Highest leverage on the branch: this one file renders 30 pages (15 slugs × desktop + `/m`).

**Files:**
- Modify: `website/src/components/pages/ServiceDetail.tsx`

**Interfaces:**
- Consumes: `ServiceContent` from `@/content/services` (do not change the type), `ServiceAnimation` from `@/components/animations/registry`, `AuditForm`, `FaqItem`, `Glyph`, `InfographicRail`, `SectionHeading`.
- Produces: nothing other tasks import. The `compact` prop must keep its current meaning (`true` = `/m`).

**Current structure (10 sections):** hero → animation → InfographicRail → "Delivery blueprint" feature rail → problem (2 paragraphs) → "What we build" (3 bordered cards) → ROI math panel → "How this ships" (3 bordered cards) → FAQ → conversion panel with `AuditForm`.

- [ ] **Step 1: Read the design law and the current file**

Read `.claude/skills/zst-design-system/SKILL.md` in full, then `website/src/components/pages/ServiceDetail.tsx`.

- [ ] **Step 2: Convert the two card grids to ruled rows (rule 1)**

"What we build" (`service.build.items`) and "How this ships" (`service.process`) are non-interactive `<article>` cards. Convert both to ruled lists:

```tsx
<div className="mt-6 border-t border-line">
  {service.build.items.slice(0, 3).map((item) => (
    <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
      <h3 className="text-base font-semibold text-ink">{item.title}</h3>
      <div>
        <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
        <p className="mono-label mt-2.5 text-ink-subtle">{item.tools.join(" · ")}</p>
      </div>
    </article>
  ))}
</div>
```

For `service.process`, put the `step.week` in the left margin column as a `.mono-label` and the step title + deliverable on the right.

- [ ] **Step 3: Give the demo a figure label (rule 3)**

Wrap the `<ServiceAnimation>` block so a caption sits beneath it:

```tsx
<figure className="mt-8">
  <ServiceAnimation animation={service.animation} variant={compact ? "compact" : "full"} className="w-full" />
  <figcaption className="fig-label mt-2.5">
    FIG. <b>01</b> — {service.name} · live demo
  </figcaption>
</figure>
```

- [ ] **Step 4: Convert the ROI panel to a margin note (rule 4)**

Replace the `rounded-[var(--radius-panel)] border border-line-strong bg-raised p-5` ROI block with `.margin-note`, keeping both strings (`roiMath.line`, `roiMath.note`) and the `tnum` class on the figure line.

- [ ] **Step 5: Rule the section boundaries (rule 2)**

Each `<section className="mt-12">` becomes `<section className="section-band section-band--left mt-12 pt-6">`. Keep the existing `<h2>` and `Glyph` inside.

- [ ] **Step 6: Verify**

Run from `website/`:
```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: typecheck and lint silent, 71/71 tests pass, build compiles with 15 service paths in each tree.

Then confirm zero violations:
```
grep -rn "shadow-" src/components/pages/ServiceDetail.tsx
grep -rnE "rounded-(md|lg|xl|2xl|3xl|full)" src/components/pages/ServiceDetail.tsx
grep -rnE "#[0-9a-fA-F]{6}" src/components/pages/ServiceDetail.tsx
```
Expected: all three return nothing.

- [ ] **Step 7: Commit**

```bash
git add website/src/components/pages/ServiceDetail.tsx
git commit -m "refactor(ui): recompose ServiceDetail into document layout"
```

---

### Task 2: Landing page (desktop + mobile)

**Files:**
- Modify: `website/src/app/(desktop)/page.tsx`
- Modify: `website/src/app/m/page.tsx`

**Interfaces:**
- Consumes: `src/content/home.ts` exports, `HomeAnimationScrollShowcase`, `GridBg`, `InfographicRail`, `FaqItem`, `Button`, `SectionHeading`.
- Produces: nothing other tasks import.

**Note on unused content:** `home.ts` exports seven blocks no page renders (`homeProblem`, `homeMethodology`, `homeServicesIntro`, `homeProofStrip`, `homeCompanyProfile`, `homeTrustConcept`, `homeHonesty`). **Do not render them in this task** — that is a content/IA decision, not a layout one. Report their existence in your report file.

- [ ] **Step 1: Read the design law and both files**

Read `.claude/skills/zst-design-system/SKILL.md`, then both page files.

- [ ] **Step 2: Apply rules 1, 2 and 5 to the desktop page**

Convert the three inline fact cards, the trust-snapshot tiles, the "what your team gets" trio, and the pricing-teaser block from bordered cards to ruled rows / hairline-divided grids. The four cluster cards in "Pick the first workflow to automate" **stay cards** — each is a link, so it contains an interaction.

- [ ] **Step 3: Figure-label the demo showcase (rule 3)**

Add a `.fig-label` caption beneath `HomeAnimationScrollShowcase`.

- [ ] **Step 4: Mirror the changes on `/m`**

Apply the same conversions to `src/app/m/page.tsx`, keeping single-column layout and `min-h-11` on every button.

- [ ] **Step 5: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71 tests. Then the three greps from Task 1 Step 6 against both files — all must return nothing.

- [ ] **Step 6: Commit**

```bash
git add website/src/app/\(desktop\)/page.tsx website/src/app/m/page.tsx
git commit -m "refactor(ui): recompose landing page into document layout"
```

---

### Task 3: Pricing and process (desktop + mobile)

The most data-dense pages on the site, and the best fit for ruled tabular treatment.

**Files:**
- Modify: `website/src/app/(desktop)/pricing/page.tsx`
- Modify: `website/src/app/m/pricing/page.tsx`
- Modify: `website/src/app/(desktop)/process/page.tsx`
- Modify: `website/src/app/m/process/page.tsx`

**Interfaces:**
- Consumes: `src/content/pricing.ts` (`pricingBands`, `pricingDeRisk`, `pricingComparison`, `pricingFaq`, `pricingCta`) and `src/content/process.ts`. Do not modify either module.

- [ ] **Step 1: Read the design law and all four files**

- [ ] **Step 2: Convert the five pricing bands to a ruled spec table (rule 5)**

Each band becomes a `.spec-row`, not a card: name and `price` on a left column with `tnum` on the price, `timeline` as a `.mono-label`, `summary` and the `included` list on the right. The `featured` band is marked with the accent — a left accent rule or an accent `.mono-label` tag — never a shadow, fill, or scale transform. Each band's `cta` is a real link, so it keeps a focus ring and all 6 states.

- [ ] **Step 3: Convert de-risk and comparison blocks (rules 1 and 4)**

`pricingDeRisk.items` become ruled rows. `pricingComparison` becomes a `.margin-note`.

- [ ] **Step 4: Convert the process phases to a numbered document sequence**

Each of the four phases gets its `week` tag in a left margin column as a `.mono-label`, with the phase name, description, and deliverables to the right, separated by `.spec-row` rules. The 30-day guarantee block and "what automation cannot fix" both become `.margin-note`.

- [ ] **Step 5: Figure-label both `AbstractScene` instances (rule 3)**

- [ ] **Step 6: Mirror to both `/m` pages**, single column, `min-h-11` buttons.

- [ ] **Step 7: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71. Then the three greps against all four files.

- [ ] **Step 8: Commit**

```bash
git add website/src/app/\(desktop\)/pricing website/src/app/m/pricing website/src/app/\(desktop\)/process website/src/app/m/process
git commit -m "refactor(ui): recompose pricing and process into ruled spec tables"
```

---

### Task 4: Work and about (desktop + mobile)

**Files:**
- Modify: `website/src/app/(desktop)/work/page.tsx`
- Modify: `website/src/app/m/work/page.tsx`
- Modify: `website/src/app/(desktop)/about/page.tsx`
- Modify: `website/src/app/m/about/page.tsx`

**Interfaces:**
- Consumes: `src/content/work.ts` and `src/content/about.ts`. Do not modify either.

**Critical:** `/work` carries the honest empty-state ("No published client case studies yet") and `/about` carries the five refusals. Both are load-bearing positioning. Preserve every string exactly.

- [ ] **Step 1: Read the design law and all four files**

- [ ] **Step 2: Give each `/work` demo card a figure label (rule 3)**

The four proof cards each embed a live `ServiceAnimation`. Number them `FIG. 01`–`FIG. 04` with a `.fig-label` caption naming the service. Each card is a link, so it stays a card.

- [ ] **Step 3: Convert the empty-state banner to a margin note (rule 4)**

The warn-styled banner becomes a `.margin-note`. Keep `text-warn` on the label only if it currently carries semantic weight; the accent rule now does the visual work.

- [ ] **Step 4: Convert `/about` refusals and stack to ruled rows (rule 1)**

`aboutRefusals.items` (5) and `aboutStack.items` (8) are non-interactive — both become ruled `.spec-row` lists. The stack list reads best as a two-column row: tool name left, the "why" right.

- [ ] **Step 5: Rule section boundaries on both pages (rule 2)**

- [ ] **Step 6: Mirror to both `/m` pages.** Note `/m/about` currently `.slice()`s to 3 of 5 refusals — preserve that truncation exactly.

- [ ] **Step 7: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71. Then the three greps against all four files.

- [ ] **Step 8: Commit**

```bash
git add website/src/app/\(desktop\)/work website/src/app/m/work website/src/app/\(desktop\)/about website/src/app/m/about
git commit -m "refactor(ui): recompose work and about into document layout"
```

---

### Task 5: Services index, audit, contact (desktop + mobile)

**Files:**
- Modify: `website/src/app/(desktop)/services/page.tsx`
- Modify: `website/src/app/m/services/page.tsx`
- Modify: `website/src/app/(desktop)/audit/page.tsx`
- Modify: `website/src/app/m/audit/page.tsx`
- Modify: `website/src/app/(desktop)/contact/page.tsx`
- Modify: `website/src/app/m/contact/page.tsx`

**Interfaces:**
- Consumes: `servicesByCluster` and `serviceClusters`, `aiToolchain` / `agenticPatterns` from `src/content/services/ai-capabilities.ts`, `AuditForm`, `ContactForm`, `ClusterAbstract`. Do not modify the form components — Task 7 owns `fields.tsx`, and the form bodies are out of scope for every task.

- [ ] **Step 1: Read the design law and all six files**

- [ ] **Step 2: Convert the services index to a catalogue index (rules 1, 2, 5)**

The four cluster sections become ruled document sections rather than bordered panels. Within each cluster the service links **stay interactive rows** — keep the link, the focus ring, and all 6 states, but drop the per-item border in favour of `.spec-row` dividers. The `aiToolchain` and `agenticPatterns` cards are non-interactive: convert to rule-divided grid cells.

- [ ] **Step 3: Figure-label each `ClusterAbstract` (rule 3)**

- [ ] **Step 4: Recompose the `/audit` and `/contact` page shells**

Do not touch the form internals. Convert only the surrounding layout: the aside blocks on `/contact` (pipeline-proof copy and the `dogfood` animation) get a `.fig-label` on the animation and `.margin-note` on the aside copy. Rule the section boundaries.

- [ ] **Step 5: Mirror to all three `/m` pages**, `min-h-11` targets throughout.

- [ ] **Step 6: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71. Then the three greps against all six files.

- [ ] **Step 7: Commit**

```bash
git add website/src/app/\(desktop\)/services website/src/app/m/services website/src/app/\(desktop\)/audit website/src/app/m/audit website/src/app/\(desktop\)/contact website/src/app/m/contact
git commit -m "refactor(ui): recompose services index, audit and contact"
```

---

### Task 6: Blog and landing-page campaigns

**Files:**
- Modify: `website/src/app/(desktop)/blog/page.tsx`
- Modify: `website/src/app/(desktop)/blog/[slug]/page.tsx`
- Modify: `website/src/app/m/blog/page.tsx`
- Modify: `website/src/app/m/blog/[slug]/page.tsx`
- Modify: `website/src/components/pages/BlogBlocks.tsx`
- Modify: `website/src/app/lp/[campaign]/page.tsx`
- Modify: `website/src/app/m/lp/[campaign]/page.tsx`

**Interfaces:**
- Consumes: `src/content/blog/index.ts` (`BlogBlock` union: p, h2, h3, ul, code, quote, callout, table). Do not change the union or any post module.

Long-form article pages are where a document language should be most obviously correct.

- [ ] **Step 1: Read the design law and all seven files**

- [ ] **Step 2: Set a reading measure on the article body**

Constrain `BlogBlocks` prose to `max-w-[68ch]`. Headings, rules, and tables may run full width.

- [ ] **Step 3: Restyle the eight block types to the document language**

`quote` becomes a `.margin-note`. `callout` becomes a `.margin-note` with a `.mono-label` kicker. `table` becomes ruled rows — `border-b border-line` per row, `bg-panel` header, `tnum` on every numeric cell, wrapped in an `overflow-x-auto` container so a wide table scrolls inside itself rather than the page. `code` keeps `.screen-frame` (a terminal is legitimately dark). `ul` uses a mono `▸` marker in the accent, not a disc.

- [ ] **Step 4: Convert the blog index cards to ruled rows (rule 1)**

Each post row: date and read-time as a `.mono-label` in a left margin column, title and description right. The whole row is a link — keep all 6 states and the focus ring.

- [ ] **Step 5: Recompose the `/lp` campaign shells** — these are noindex conversion pages with a form; change layout only, never the form internals.

- [ ] **Step 6: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71, 4 blog slugs prerendered in each tree. Then the three greps against all seven files.

- [ ] **Step 7: Commit**

```bash
git add website/src/app/\(desktop\)/blog website/src/app/m/blog website/src/components/pages/BlogBlocks.tsx website/src/app/lp website/src/app/m/lp
git commit -m "refactor(ui): recompose blog and campaign pages into document layout"
```

---

### Task 7: Site chrome

The frame around every page — done last so it is tuned against finished pages.

**Files:**
- Modify: `website/src/components/layout/Footer.tsx`
- Modify: `website/src/components/layout/MobileHeader.tsx`
- Modify: `website/src/components/layout/MobileBottomBar.tsx`
- Modify: `website/src/components/forms/fields.tsx`
- Modify: `website/src/components/ui/AbstractScene.tsx`
- Modify: `website/src/components/ui/ClusterAbstract.tsx`

**Interfaces:**
- Consumes: `footerGroups`, `serviceClusters`, `waLink`, `defaultWaPrefill` from `@/config/site`. Do not modify `src/config/site.ts`.
- Produces: `fields.tsx` exports `FieldShell`, `TextField`, `TextArea`, `SelectField`, `ChipGroup` — **keep every export name and prop signature identical**, because `AuditForm` and `ContactForm` consume them and are owned by no task.

- [ ] **Step 1: Read the design law and all six files**

- [ ] **Step 2: Recompose the footer as a document colophon**

Five link groups divided by hairline rules rather than gaps; `bg-panel` ground; the `StatusStrip` becomes the bottom rule of the page. Every link keeps its focus ring.

- [ ] **Step 3: Verify the form fields against the 6-state contract**

`fields.tsx` is the highest-risk file here: every input needs default / hover / focus-visible / active / disabled / error states, a visible label (never placeholder-as-label), an inline error tied by `aria-describedby`, and `aria-invalid` on failure. Inputs get `border-line` at rest, `border-line-strong` on hover, the 2px accent ring on focus, and `border-err` with `text-err` help text on error. `ChipGroup` options are ≥44px on `/m`.

- [ ] **Step 4: Retune `AbstractScene` and `ClusterAbstract` to the paper palette**

Both are decorative SVG. Confirm they use `currentColor` or token vars — no raw hex — and that they read as technical drawings (hairline strokes, no fills heavier than `bg-raised`). Both must be `aria-hidden` unless they carry a real caption.

- [ ] **Step 5: Check the mobile chrome hit targets**

`MobileHeader` hamburger, the full-screen dialog's close control, every accordion row, and both `MobileBottomBar` actions must be ≥44px and keep visible focus. The bottom bar keeps its safe-area padding.

- [ ] **Step 6: Verify**

```
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```
Expected: all pass, 71/71. Then the three greps against all six files.

- [ ] **Step 7: Commit**

```bash
git add website/src/components/layout website/src/components/forms/fields.tsx website/src/components/ui/AbstractScene.tsx website/src/components/ui/ClusterAbstract.tsx
git commit -m "refactor(ui): recompose site chrome and form fields"
```

---

## Self-Review

**Spec coverage.** The 19 page files plus 6 chrome files identified in the Phase 3 / Phase 1b audit are each assigned to exactly one task; the file-ownership table above is the check. `ServiceDetail` (Task 1) covers the 30 service pages. Files deliberately excluded: `globals.css` and the skills (already final, commit `41ffaa3`), `src/content/**` (copy is out of scope), `AuditForm`/`ContactForm` bodies (form logic is out of scope; only `fields.tsx` styling is in scope), and the four `Doc` components built in the previous phase (`PrivacyPolicyDoc`, `TermsDoc`, `FaqPageDoc`, `IndustriesDoc`) — those were authored directly in the new language.

**Placeholder scan.** Every step names exact files, exact class names from the law, and exact verification commands. The three grep commands and the four-command gate are literal. Where JSX is prescriptive (Task 1 Steps 2–3) the code block is complete and runnable.

**Type consistency.** No task introduces or changes a type. Two signatures are pinned explicitly: `ServiceDetail`'s `compact` prop (Task 1) and the five `fields.tsx` exports (Task 7), because consumers of both sit outside their owning task.

**Known risk.** The conversion rules are stylistic, so "done" is partly a judgment call. The task reviewer's gate is the Global Constraints block plus the six conversion rules — a reviewer should reject a task that merely re-pigments without converting cards to rows.
