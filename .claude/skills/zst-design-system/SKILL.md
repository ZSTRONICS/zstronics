---
name: zst-design-system
description: ZSTronics design tokens + anti-AI-slop law. MANDATORY before any UI component, page, style, or layout work in this repo. Contains exact tokens, the banned-pattern blacklist, and the 6-state component contract.
---

# ZSTronics Design System — "Industrial Blueprint Precision"

Futurism = telemetry, schematics, monospace data, hairline engineering grids. A control room, not a nightclub. Dark-first executed at Linear/Raycast fidelity.

## Tokens (Tailwind v4 `@theme` in `globals.css` — use these, never raw hex in components)

| Role | Token | Value |
|---|---|---|
| Page canvas | `bg-canvas` | `#0B0C0E` (neutral near-black — NEVER navy/slate/purple drift) |
| Section surface | `bg-surface` | `#101214` |
| Raised panel | `bg-raised` | `#16181B` |
| Terminal/dashboard panel | `bg-panel` | `#0D1117` |
| Text default | `text-ink` | `#F4F5F6` |
| Text muted | `text-ink-muted` | `#9BA1A6` |
| Text subtle | `text-ink-subtle` | `#6A7075` (large text only — contrast) |
| Hairline border | `border-line` | `rgba(244,245,246,0.08)` |
| Strong border | `border-line-strong` | `rgba(244,245,246,0.16)` |
| Accent (ONE) | `accent` | `#FF5C1A` hover `#FF7038` |
| Success (status only) | `ok` | `#2FBF71` |
| Warning | `warn` | `#E5A50A` · Error `err` `#E5484D` |
| Radius | `radius-sharp` 2px · `radius-panel` 4px | nothing larger (exception: inside tool-authentic canvases, e.g. n8n nodes 8px) |
| Easing | `--ease-out-industrial` `cubic-bezier(0.22,1,0.36,1)` · inout `cubic-bezier(0.65,0,0.35,1)` | |

**Accent discipline:** small doses — active states, data pulses, ONE primary CTA per viewport, focus rings. Never a background wash, never large fills. Green `ok` means "something executed successfully" (ticks, live badges) — never decoration.

**Typography:** Geist Sans (display+body, ≤6 sizes, display tracking −0.02em) + Geist Mono (eyebrows, labels, stats, timestamps, terminal, status strips: 12–13px uppercase +0.08em). No other families, no font-weight soup (400/500/600/700 only).

**Structure:** 8-pt spacing scale · 12-col grid · content max-width 1200–1320px (wider gutters ≥1920px viewports) · hairline section borders · `.dot-grid` texture ≤6% white in hero/section breaks · crosshair corner markers via `<Crosshair/>` · elevation by border+tone shift only.

**Layout:** asymmetric/editorial. Hero = left-aligned type, artifact/diagram right. Grids = varied-cell bento with hairline dividers. Left-align headings.

## The blacklist (any TWO together = build-stopping defect; each alone = fix before merge)

Purple/indigo/cyan gradients · glassmorphism · neon glow washes · multi-layer shadow stacks · blob/mesh backgrounds · emoji as icons · centered hero + 3 uniform cards · uniform 12–16px radii (shadcn fingerprint) · stock photos/3D robots/glowing brains · "AI-Powered" ✨ badge pills · animate-everything · `transition: all` · unmodified-Inter look · fake logo walls · dark-for-dark's-sake muddiness (keep contrast aggressive).

Cards ONLY when they contain a user interaction. If removing border/radius doesn't hurt the interaction, remove the card.

## Component contract

Every interactive element ships **6 designed states**: default / hover / focus-visible / active / disabled / loading. Focus = 2px accent ring, 2px offset (`outline-none` without replacement is banned). Buttons are verbs. Hit targets ≥44px on mobile pages, ≥24px desktop. `cursor-pointer` on clickables. Hover states increase contrast.

Icons: custom SVG glyphs or mono symbols (→ ▸ ● ✓), one stroke width (1.5px), one family. Numbers in data contexts: `tabular-nums` always.

## Reject-if checklist (self-apply before returning any UI code)

- [ ] Raw hex/px where a token exists → reject
- [ ] Any blacklist pattern present → reject
- [ ] Interactive element missing any of 6 states or focus ring → reject
- [ ] Centered-symmetric layout where editorial asymmetry was possible → reject
- [ ] Second accent color introduced → reject
- [ ] Radius >4px outside tool-authentic canvases → reject
- [ ] Copy violates zst-copy banned list → reject (load that skill)
