---
name: zst-design-system
description: ZSTronics design tokens + anti-AI-slop law. MANDATORY before any UI component, page, style, or layout work in this repo. Contains exact tokens, the banned-pattern blacklist, and the 6-state component contract.
---

# ZSTronics Design System

**Source of truth: `website/design_handoff_zstronics_brand/` (README.md + tokens.css), 2C Pinwheel direction.** That handoff is a finished brand system delivered to the client. Its colours, typography, spacing and structure are FINAL. Do not invent, substitute, or "improve" a value. If something you need is not in the handoff, derive it from what is, and say so in your report.

The look: rules, not boxes. Ink and Signal Blue on a warm-grey ground. Everything flush left, every corner square, nothing floating.

## Tokens (Tailwind v4 `@theme` in `globals.css` — use these, never raw hex)

| Role | Token | Value |
|---|---|---|
| Brand / primary action | `brand` | `#1B4DB1` Signal Blue — **ONE per screen** |
| Hover / pressed | `brand-deep` | `#143A86` |
| Accent on dark grounds | `brand-light` | `#5B8AE0` |
| Page + card surface | `ground` | `#F3F2F2` |
| Image wells | `ground-alt` | `#E6E4E2` |
| Text, 2px rules, dark ground | `ink` | `#201E1D` |
| Body copy | `ink-soft` | `#4A4744` |
| Labels, meta, secondary | `muted` | `#8A8681` |
| Hairline inside a card | `line` | `#D6D4D2` |
| Negative / overdue / failure | `alert` | `#EC3013` — **nothing else, ever** |

**Colour discipline.** Signal Blue is the primary action and appears once per screen. `alert` red marks negative values, overdue items, and failures — never a decorative accent, never a fill larger than a chip. There is no green: a favourable delta is Signal Blue, a flat one is `ink-soft`. `brand-light` appears only on ink or blue grounds.

**Typography — Archivo.** It is the family for all chrome and content. Weights 400/500/600/700/800.

**The one monospace exception.** `--font-tool-mono` (system stack, zero network cost) is permitted *only* inside `.screen-frame` and the demo canvases that imitate real tools — terminal output, code blocks, the n8n canvas. A terminal is monospace in life; rendering it in Archivo is the same category of lie as rendering a Grafana board on white, which is why the dark-surface exception exists. This is the narrow twin of that rule, not a second brand face. Monospace anywhere in page chrome, headings, labels, body copy, or UI is still a defect.

| Style | Size / weight | Tracking |
|---|---|---|
| Hero display | 60px / 800, line-height 0.98 | `tracking-display` −0.035em |
| Display | 44px / 800 | `tracking-h1` −0.03em |
| Heading | 26px / 700 | `tracking-h2` −0.01em |
| Card title | 15–17px / 700 | 0 |
| Body | 16px / 500, line-height 1.55 | 0 |
| Small body | 13px / 500, line-height 1.6 | 0 |
| Label (uppercase) | 10–11px / 700 | 0.20–0.24em — use `.label` |
| KPI number | 30px / 700, tabular | −0.02em |

Numbers in tables and KPIs always carry `.tnum` and are right-aligned in tables.

## Structure

- **Border radius: `radius-panel` = 4px.** *(Deviation 3 from the handoff, which says 0. Owner-approved: at 0 the composition read as harsh. 4px is the ceiling — it is not licence to drift toward a soft, generic SaaS look, and nothing goes higher.)*
- **Rules:** 2px `ink` between major sections and around framed regions (`.rule-t`, `.rule-b`, `.rule-frame`). 1px `line` between rows inside a card (`.hairline-t`, `.hairline-b`, `.spec-row`).

### Frames enclose sparingly — this is the rule most easily got wrong

A rule **divides**; a frame **encloses**. Default to dividing. The failure mode this system fell into once already: drawing a border around a section, then around each block inside it, then around each cell inside those — three levels of enclosure, which reads as cramped and boxy no matter how correct the tokens are.

- **Never nest a frame inside a frame.** One level of enclosure per region, maximum. If a `.rule-frame` contains an `.ink-grid`, remove one of them.
- A group of stats, facts, or labels is **bare cells separated by rules or whitespace**, not a boxed grid of boxed cells.
- Frames earn their place around a *form*, a *demo canvas*, or a *single call to action* — not around ordinary content.
- **Use the padding scale generously.** Hero and major sections take `--pad-lg` (40px) or `--pad-xl` (64px); 16px is for the inside of a row, not the inside of a page section. Cramped padding is most of what makes a layout feel boxy.
- **Use the type scale.** `text-display` (60/800), `text-h1` (44/800), `text-h2` (26/700), `text-kpi` (30/700). A hero set at 48/600 is not this brand. Big type is what buys the airiness that removing frames opens up.
- `.brand-band` (full-bleed Signal Blue statement) and `.bw-photo` are part of the composition, not decoration — the handoff's own page spec closes on a brand band and opens with a photograph.
- **The grid idiom:** cards sit in a CSS grid with `gap: 2px` over an ink background, so the ink shows through **as** the rule — use `.ink-grid`. Never use margins for this, and never `divide-x`/`divide-y` (they misfire on wrapped rows; the gap is the divider).
- **Padding scale: 16 / 24 / 40 / 64px** only.
- **No shadows.** Elevation is expressed by rules and ground contrast.
- **Everything flush left** — including button labels (`text-align: left`) and hero copy. Nothing is centered.

## Affordances defined in `globals.css`

`.label` · `.tnum` · `.rule-t` / `.rule-b` / `.rule-frame` · `.hairline-t` / `.hairline-b` · `.spec-row` · `.ink-grid` · `.margin-note` (2px ink left rule) · `.row-alert` (2px alert left rule) · `.empty-state` · `.ink-band` · `.brand-band` · `.bw-photo` · `.fig-label` · `.screen-frame` · `.mark-pulse` · `.cv-auto`

## Logo

`PinwheelMark` and `LogoMark` in `src/components/ui/LogoMark.tsx` implement the 2C Pinwheel verbatim on a 100×100 grid. Wordmark is Archivo 700, +0.15em, uppercase; `LLC` is a separate 11px/700 muted span. The descriptor line drops below a 24px mark. Minimum sizes: icon 16px, full lockup 96px wide. **Never** rotate, fade, tint, round, re-letter, or place the mark on a photograph without a solid field behind it. On ink: mark in `ground` with the accent bar in `brand-light`. On blue: mark in `ground` with the accent at 60%.

## Motion

Transitions are **120–180ms ease-out, colour only**. Nothing scales, lifts, or fades in on scroll. Loading is the mark's accent bar pulsing (`.mark-pulse`, 1.2s, opacity 1 → 0.4) — **there are no spinners**. Reduced motion pauses every loop and collapses transitions.

## Imagery and icons

Photography is **black and white only** (`.bw-photo` / pre-processed). No tinting, no duotone, no colour photography. Icons are Lucide, 2px stroke, square caps, no rounded joins — or the repo's own `Glyph` set at one stroke width.

## The blacklist (any TWO together = build-stopping defect; each alone = fix before merge)

Any `shadow-*` or `drop-shadow` · any border radius · gradients · glassmorphism · glow · a second accent colour · green as "success" · red used decoratively · purple/indigo/cyan · emoji as icons · centered layouts or centered hero + 3 uniform cards · `divide-x`/`divide-y` for card grids · monospace outside `.screen-frame` or a tool-authentic canvas (see the typography exception) · `transition: all` · transforms on hover · scroll-triggered fade-ins · spinners · colour photography · stock photos / 3D robots / glowing brains · "AI-Powered" ✨ badge pills · fake logo walls.

Cards ONLY when they contain a user interaction. If removing the frame would not hurt an interaction, it is a row — use `.spec-row` or an `.ink-grid` cell.

## Component contract

Every interactive element ships **6 designed states**: default / hover / focus-visible / active / disabled / loading.

- **Primary button:** Signal Blue fill, `ground` label, no border; hover and pressed `brand-deep`; label flush left, 13–14px/600, padding 14px/22px. No radius, no shadow, no transform.
- **Secondary button:** transparent with a 2px ink border; hover fills `rgba(27,77,177,0.08)`.
- **Disabled:** 45% opacity.
- **Focus:** `outline: 2px solid #1B4DB1; outline-offset: 2px` — never the browser default, never removed without replacement.
- **Hit targets:** ≥44px on `/m` pages (`min-h-11`), ≥24px desktop.
- **Empty states:** a 2px ink rule with a 13px muted line beneath. No illustrations.
- **Errors:** `alert` text, or a 2px `alert` left border on the row.

## Reject-if checklist (self-apply before returning any UI code)

- [ ] Raw hex/px where a token exists → reject
- [ ] Any blacklist pattern present → reject
- [ ] Any `shadow-*`, or a radius above 4px → reject
- [ ] A frame nested inside another frame → remove one level
- [ ] A page section padded at 16px where 40/64px belongs → reject
- [ ] A heading using a raw `text-2xl font-semibold` instead of the type scale → reject
- [ ] Monospace outside `.screen-frame` / a tool-authentic canvas → reject
- [ ] A second Signal Blue primary action in the same viewport → reject
- [ ] Green used for success, or red used for anything but negative/overdue/failure → reject
- [ ] A card containing no interaction → convert to a row or an `.ink-grid` cell
- [ ] `divide-x`/`divide-y` used for a card grid → replace with `.ink-grid`
- [ ] Interactive element missing any of 6 states or the focus ring → reject
- [ ] Centered text or a centered layout → reject (everything flush left)
- [ ] Copy violates zst-copy banned list → reject (load that skill)
