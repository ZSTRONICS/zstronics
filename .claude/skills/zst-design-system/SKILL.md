---
name: zst-design-system
description: ZSTronics design tokens + anti-AI-slop law. MANDATORY before any UI component, page, style, or layout work in this repo. Contains exact tokens, the banned-pattern blacklist, and the 6-state component contract.
---

# ZSTronics Design System — "Engineering Paper"

The site reads as a **technical document**: a spec sheet, an audit report, an engineering drawing. Paper field, ruled hairlines, figure labels, tabular data, margin notes. We publish prices, written quotes, and architecture diagrams — the page should look like the artifact it describes.

A document, not a brochure. The reference points are engineering drawings, Swiss technical documentation, and a well-set datasheet — never a SaaS landing page.

## Tokens (Tailwind v4 `@theme` in `globals.css` — use these, never raw hex in components)

| Role | Token | Value |
|---|---|---|
| Paper field (page) | `bg-canvas` | `#F5F3ED` warm paper — NEVER cool grey/blue drift |
| The sheet | `bg-surface` | `#FCFBF8` |
| Tinted block | `bg-raised` | `#EDEAE1` |
| Strongest paper tone | `bg-panel` | `#E4E0D5` (table headers, footers) |
| Screen (demos only) | `bg-screen` / `text-screen-ink` | `#101317` / `#E8E6E1` |
| Text default | `text-ink` | `#14161A` |
| Text muted | `text-ink-muted` | `#4A4E56` |
| Text subtle | `text-ink-subtle` | `#6E7178` (labels + large text only) |
| Hairline rule | `border-line` | `rgba(20,22,26,0.14)` |
| Strong rule | `border-line-strong` | `rgba(20,22,26,0.28)` |
| Accent (ONE) | `accent` | `#C2410C` rust · hover `#9A3412` · wash `accent-wash` |
| Success (status only) | `ok` | `#15803D` |
| Warning | `warn` | `#A16207` · Error `err` `#B91C1C` |
| Radius | `radius-sharp` **0px** · `radius-panel` **2px** | nothing larger, no exceptions outside tool-authentic canvases |
| Easing | `--ease-out-industrial` `cubic-bezier(0.22,1,0.36,1)` · inout `cubic-bezier(0.65,0,0.35,1)` | |

**Accent discipline:** rust is a red pen on a spec. Small doses — section ticks, figure numbers, active states, ONE primary CTA per viewport, focus rings, the `.margin-note` rule. Never a background wash, never a large fill, never a gradient. `ok` green means "this executed" (ticks, live badges) — never decoration.

**Contrast is load-bearing:** accent on `surface` is 5.0:1 and white on accent is 5.2:1 — both AA. Do not lighten the accent. Do not put `text-ink-subtle` on anything under 16px that isn't a mono label.

## Document affordances (use these instead of inventing cards)

| Class | Use |
|---|---|
| `.graph-grid` | Graph paper: 8px minor rule, 40px major. Decorative, `aria-hidden`, hero and section breaks only |
| `.paper-frame` | A sheet — hairline box on the paper field. The default container for a diagram or demo |
| `.fig-label` | Figure caption: mono, uppercase. Wrap the number in `<b>` for accent: `FIG. <b>04</b> — LEAD PIPELINE` |
| `.screen-frame` | Dark bezel. **Tool-authentic demos only** (grafana, terminal). A real Grafana board is dark; framing it as a screen is honest, a light re-skin is a lie |
| `.margin-note` | Left-margin annotation with a 2px accent rule — asides, caveats, the honesty copy |
| `.spec-row` | Ruled data row for tables, pricing bands, deliverable lists |
| `.section-band` + `--left`/`--right`/`--center` | Section rhythm: a top rule with a 3px accent tick. Not a floating card |
| `.hairline-t` / `.hairline-b` | Single-side rules |
| `.rule-strong` | A 1px strong divider |
| `.mono-label` / `.tnum` | Telemetry labels (11px, +0.1em, uppercase) / tabular numerals |

**Typography:** Geist Sans (display + body, ≤6 sizes, display tracking `tracking-display` = −0.03em) + Geist Mono (eyebrows, figure numbers, labels, stats, timestamps, status strips: 11px uppercase +0.1em). No other families. Weights 400/500/600 only — 700 is reserved for the rare display line.

**Structure:** 8-pt spacing scale · 12-col grid · content max-width 1200–1320px (wider gutters ≥1920px) · **rules divide sections, not gaps** · elevation does not exist — depth comes from rule weight and paper tone, never shadow.

**Layout:** asymmetric and editorial. Hero = left-aligned type with the artifact/diagram right. Grids = varied-cell with hairline dividers. Left-align headings. A document has a margin column — use it for figure numbers, phase tags, and annotations.

## The blacklist (any TWO together = build-stopping defect; each alone = fix before merge)

Shadows of any kind (`shadow-*`, `drop-shadow`) · gradients as decoration · purple/indigo/cyan · glassmorphism · glow · blob/mesh backgrounds · emoji as icons · centered hero + 3 uniform cards · radius >2px · rounded-full on anything but a status dot or spinner · stock photos / 3D robots / glowing brains · "AI-Powered" ✨ badge pills · animate-everything · `transition: all` · unmodified-Inter look · fake logo walls · a dark section that isn't a `.screen-frame` around a tool-authentic demo · washed-out low-contrast paper (keep ink aggressive).

Cards ONLY when they contain a user interaction. If removing the border doesn't hurt the interaction, remove the card and use a `.spec-row` or a rule instead. **On paper, most "cards" are rows.**

## Component contract

Every interactive element ships **6 designed states**: default / hover / focus-visible / active / disabled / loading. Focus = 2px accent ring, 2px offset (`outline-none` without replacement is banned). Buttons are verbs. Hit targets ≥44px on `/m` pages, ≥24px desktop. `cursor-pointer` on clickables. Hover increases contrast — on paper that means darkening ink or the rule, never adding a shadow.

Icons: custom SVG glyphs or mono symbols (→ ▸ ● ✓), one stroke width (1.5px), one family. Numbers in data contexts: `tabular-nums` always.

## Reject-if checklist (self-apply before returning any UI code)

- [ ] Raw hex/px where a token exists → reject
- [ ] Any blacklist pattern present → reject
- [ ] Any `shadow-*` utility → reject
- [ ] Interactive element missing any of 6 states or focus ring → reject
- [ ] A card that contains no interaction → convert to a row or a rule
- [ ] Centered-symmetric layout where editorial asymmetry was possible → reject
- [ ] Second accent color introduced → reject
- [ ] Radius >2px, or a dark surface outside `.screen-frame` → reject
- [ ] Copy violates zst-copy banned list → reject (load that skill)
