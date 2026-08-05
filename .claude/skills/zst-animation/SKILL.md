---
name: zst-animation
description: ZSTronics animation standards and recipes. MANDATORY before building or modifying any animation in this repo — the service demos, micro-interactions, counters, or canvas scenes. Contains the engine split, per-technique recipes, performance rules, and reduced-motion law.
---

# ZSTronics Animation Standards

The site's thesis: **the demo is the case study**. Animations show automations *executing* — they are engineering artifacts, not decoration. Full specs per animation: `research/SYNTHESIS.md` §4; deep recipes: `research/animation-techniques.md` + `research/tool-aesthetics.md`.

## Engine split (do not deviate)

- **GSAP 3.13+** (free incl. all plugins) via `useGSAP()` from `@gsap/react` — every choreographed SVG demo timeline (workflow, email, devops, funnel, grafana, dogfood). Plugins allowed: ScrollTrigger, DrawSVG, MotionPath, MorphSVG.
- **Motion** (`motion/react`) via shared `LazyMotionProvider` + `m` components (~4.6KB) — React-state UI: chat bubbles, AnimatePresence exits, `layoutId` shared-element moves, spring counters (`useMotionValue` + `Intl.NumberFormat`).
- **Canvas 2D** ONLY for `brain` (d3-force graph) and `voice` (sine ribbon). Both behind `next/dynamic ssr:false` with a static SVG fallback, DPR capped at 2.
- Scroll: IntersectionObserver triggers are the baseline (`useInViewOnce`, threshold 0.35). ScrollTrigger scrub ONLY on the hero. CSS `animation-timeline` only as `@supports` enhancement.

## Hard rules

1. `"use client"` leaf components — pages stay Server Components.
2. Animate **transform / opacity / stroke-dashoffset only**. No width/height/top/left/filter animation. Glows = pre-blurred shapes crossfaded via opacity.
3. **Deterministic first paint.** No `Math.random()` in render — seed by index (`const seed = (i * 9301 + 49297) % 233280 / 233280`). No `Date.now()` in render paths.
4. rAF loops: per-frame state in `useRef` (never useState at 60fps), `cancelAnimationFrame` on unmount, delta-time clamped, particles/nodes pooled.
5. IO play/pause + `document.hidden` pause. **≤1 canvas loop running at a time** — acquire/release the `canvasArbiter` token.
6. **Reduced motion = completed state, never blank**: full diagram with all ticks green, counters at final values, transcript fully shown. Use shared `useReducedMotionSafe` + `gsap.matchMedia` + the global CSS fallback.
7. Hero copy is static server HTML. Animation enhances; it never gates LCP (no opacity-0-until-JS on hero text).
8. `role="img"` + descriptive `aria-label` on every diagram; decorative layers `aria-hidden`.
9. Micro-interactions 150–300ms with token easings; demo timeline steps ~0.6s; loops get 1.5–2s `repeatDelay`. Exit ≈ 60–70% of enter duration.
10. Legal: original "inspired-by" compositions only. Invented glyphs, shifted accents (never n8n `#FF6D5A`/`#EA4B71` or Zapier `#FF4F00` as heroes). No real logos, app icons, or the OpenClaw mascot. Tool names in plain text are fine.

## Core recipes

**Bezier connector (n8n-style):** `M x1,y1 C x1+d,y1 x2-d,y2 x2,y2` where `d = max(40, 0.5·|x2−x1|)`. 2px stroke.

**Self-drawing path (no hydration mismatch):** set `pathLength="1"` on the path, then `stroke-dasharray: 1; stroke-dashoffset: 1 → 0`. Never `getTotalLength()`.

**Traveling data dot:** GSAP MotionPathPlugin along the connector path, 0.5–0.8s per edge.

**Marching ants (active edge):** `stroke-dasharray: 6 6` + CSS keyframes `stroke-dashoffset: 0 → -12`, ~0.5s/cycle, linear.

**Success tick:** corner badge scale 0 → 1.15 → 1 (0.25s, ease-out) + tick path DrawSVG.

**Typing:** 40ms/char via char-count motion value; block cursor `steps(1)` blink; instant output block after 300ms pause. Never per-char DOM nodes.

**Counter:** spring to target, `tabular-nums`, fires once in view, never animates from zero on loop replays.

**Force graph:** hand-rolled d3-force pattern — manyBody −80, link distance 50, collide, `alphaTarget 0.02` perpetual drift; ~120 pooled nodes radius-by-degree; hover/roaming focus brightens neighborhood, dims rest to ~18%.

**Voice ribbon:** ~200 points, `y = Σ Aᵢ·sin(kᵢx + ωᵢt) · envelope(x)`, 3 translucent layers; amplitude target mutated by timeline state (listen/user/agent).

## Reject-if checklist

- [ ] Animates layout properties or `filter` → reject
- [ ] `Math.random()`/`Date.now()` in render → reject
- [ ] No reduced-motion completed-state path → reject
- [ ] Canvas without arbiter token / ssr:false / static fallback → reject
- [ ] Loop without IO + `document.hidden` pause → reject
- [ ] Real tool logo/icon/mascot or tool-brand hero color → reject
