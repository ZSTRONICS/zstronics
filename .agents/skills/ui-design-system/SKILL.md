---
name: attimo-ui-design-system
description: >-
  Enterprise 3-tier design-token architecture (primitive → semantic → component)
  for Attimo web/SaaS UI. Use when creating components, themes, CSS variables,
  Tailwind tokens, or any screen styling. Never hardcode hex/px when a token exists.
---

# UI Design System (Enterprise tokens)

## Layer
Kernel UX — shared across all industries; packs may extend **component** tokens, never fork Tier-2 semantics.

## Authority
This skill · [tokens.w3c.json](./tokens.w3c.json) · `.agents/skills/web-assistive-minimal/SKILL.md` · `attimo-design` brand kit when present · user frontend brand rules (no AI-slop themes)

## When to load
Always with `ui-human-centric` before any UI build. Pair with `ui-web-responsive` for web.

---

## Token architecture (3 tiers — mandatory)

**Tier 1 — Primitive (raw values; never use directly in components):**
```
color.blue.50 … color.blue.900
color.neutral.0 … color.neutral.1000
color.red / green / amber / (semantic hues) .50 … .900
font.size.100=12  .200=14  .300=16  .400=18  .500=20  .600=24  .700=30  .800=36  .900=48
font.weight.regular=400  .medium=500  .semibold=600  .bold=700
space.0=0 .1=4 .2=8 .3=12 .4=16 .5=20 .6=24 .8=32 .10=40 .12=48 .16=64
radius.none=0 .sm=4 .md=8 .lg=12 .xl=16 .full=9999
elevation.0 … .5
duration.fast=100ms .base=200ms .slow=300ms
z.index.base=0 .dropdown=1000 .sticky=1100 .overlay=1200 .modal=1300 .toast=1400 .max=9999
```

**Tier 2 — Semantic (role-based; components consume ONLY these):**
```
color.bg.canvas / .surface / .surface-raised / .overlay
color.fg.default / .muted / .subtle / .on-accent
color.action.primary / .primary-hover / .primary-active / .primary-disabled
color.action.secondary / .danger / .success / .warning / .info
color.border.default / .strong / .focus
color.focus.ring
color.status.suggested / .accepted / .dismissed / .sandbox-preview
space.inset.sm/md/lg  space.stack.sm/md/lg  space.inline.sm/md/lg
text.body / .body-strong / .label / .caption / .heading.sm/md/lg/xl
density.simple.* / density.pro.*   # maps to space + text scales
```

**Tier 3 — Component tokens (map to semantic):**
```
button.bg.default = color.action.primary
button.bg.hover   = color.action.primary-hover
button.radius     = radius.md
input.border      = color.border.default
input.border.focus= color.border.focus
card.bg           = color.bg.surface
card.radius       = radius.lg
chip.suggested.bg = color.status.suggested
confirm.primary   = color.action.primary
```

Concrete values: [tokens.w3c.json](./tokens.w3c.json) (light + dark). Prefer CSS variables `--attimo-*` derived from that file.

---

## Foundations (fixed)

- **Spacing:** 8-point grid, 4px sub-steps. All margins/padding/gaps are `space.*`.
- **Type scale:** modular scale above; line-height 1.4–1.5 body, 1.2–1.3 headings.
- **Radius:** 4 / 8 / 12 / 16 / full — avoid `rounded-full` pills for primary actions (enterprise restraint).
- **Elevation:** 6 levels; tonal/shadow consistent per platform.
- **Breakpoints:** `sm 600 / md 905 / lg 1240 / xl 1440`.
- **Density:** `simple` (Assistive Minimal) | `pro` (Full control / expert tables). Toggle must not invent a third grid.

---

## Component contract (every component MUST ship with)

States: `default · hover · focus-visible · active · disabled · loading · error · empty · read-only`

Plus: correct ARIA role, keyboard support, RTL, light+dark tokens, documented props, usage do's & don'ts.

HITL surfaces (Suggested / Accept / Edit / Dismiss) must reuse Assistive Minimal chip/confirm patterns — never one-off confirm chrome per stage.

---

## Attimo brand & anti-slop (non-negotiable)

When Attimo brand kit exists, **brand tokens win** over generic blue primitives.

Reject by default:
- Purple-on-white / purple→indigo gradient themes
- Warm cream `#F4F1EA` + terracotta “AI brochure” look
- Glow effects, multi-layer shadows, emoji as UI chrome
- Hero card grids / floating promo badges on product surfaces
- Cards in heroes; cards only when they contain a user interaction

Cards default: **no**. If removing border/shadow/radius does not hurt interaction, do not use a card.

---

## Governance

- Semver `MAJOR.MINOR.PATCH`; changelog per release
- Deprecation ≥1 minor before removal
- Contribution: problem → proposal → a11y check → tokens used
- PRs that introduce raw hex/px where a token exists: **reject**

## Do

1. Consume Tier-2 or Tier-3 only in components.
2. Implement all 9 states + focus-visible ring via `color.focus.ring`.
3. Reuse an existing component API before inventing a variant.
4. Map schedule analysis widgets to Baseline+Current (never bare Selected as default SoT view).

## Do not

- Hardcode color/spacing/font/radius/motion.
- Put pack ontology colors into kernel chrome.
- Ship dark-mode-only product chrome (light is default for planner work; dark is supported, not required).
- Invent tokens mid-PR without updating [tokens.w3c.json](./tokens.w3c.json).
