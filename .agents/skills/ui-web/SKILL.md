---
name: attimo-ui-web
description: >-
  Responsive, accessible, performant web UI for Attimo (mobile-first → xl).
  Primary platform skill for p-scheduler-web. Breakpoints sm/md/lg/xl, WCAG 2.2,
  Core Web Vitals, enterprise tables, Assistive Minimal HITL surfaces.
---

# UI Web (Responsive — all sizes)

## Layer
Kernel — primary Attimo surface (`p-scheduler-web`). All industries share the same responsive shell.

## Authority
This skill · `ui-design-system` · `web-assistive-minimal` · `ui-human-centric` · `i18n-en-tr` · Next.js app conventions in `p-scheduler-web`

## When to load
Default for any web screen, layout, CSS, or component work.

---

## Breakpoints & layout

```
sm ≥600  md ≥905  lg ≥1240  xl ≥1440
max content width ~1200–1280px; line length 45–75 chars
```

- Mobile-first; CSS Grid for page layout, Flexbox for components, **container queries** for reusable components.
- Fluid type/space with `clamp()`; 8-point spacing via tokens only.
- Navigation: compact → top/sidebar; enterprise apps may use persistent collapsible sidebar.
- Authenticated product: **one composition per job**, not marketing dashboard chrome.

## Accessibility (WCAG 2.2)

Semantic HTML5 landmarks, one `h1` + logical heading order, keyboard operability, `:focus-visible`, 4.5:1 text / 3:1 UI contrast, targets ≥24px (prefer 44), 200% zoom + 320px reflow, `prefers-reduced-motion`, `prefers-color-scheme`, ARIA only when native semantics can't, skip-to-content, accessible names on all controls.

## Performance (Core Web Vitals = UX)

```
LCP < 2.5s   INP < 200ms   CLS < 0.1
```

Reserve media space, lazy-load below fold, `font-display: swap`, code-split, prefetch key routes. Bryntum/AG Grid: load behind license gate; never inflate LCP on `/intake`.

## Enterprise web patterns

- Data tables: sort/filter/column resize/virtualized rows/bulk select (AG Grid after Gate4)
- Pagination vs infinite scroll — prefer explicit pagination for SoT lists
- Master-detail, multi-step forms with inline validation
- Command palette (power users), toasts, skeleton loaders
- Density `simple` | `pro`

## Attimo web composition rules

- Brand-first only on marketing/landing; product routes: job-first, Assistive Minimal.
- No hero gradients, promo badges, or card grids on `/intake` / HITL.
- Cards only as interaction containers.
- Empty/loading/error honest — no fake chart skeletons.
- Analysis: Baseline+Current binding; never Selected-as-default SoT.

## Embed instruction

> Build mobile-first across sm/md/lg/xl. Semantic HTML, tokenized spacing/type, `clamp()`, container queries, `:focus-visible`, 4.5:1/3:1 contrast, ≥24px targets. Dark mode + reduced-motion supported. Meet LCP<2.5s / INP<200ms / CLS<0.1. Obey Assistive Minimal on HITL.

## Do not

- Port Material bottom-nav or iOS tab patterns wholesale into web without need.
- Ship raw hex/px where tokens exist.
- Block stranger niches on waitlist-only UI.
