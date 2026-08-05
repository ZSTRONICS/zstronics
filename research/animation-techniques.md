# Animation Techniques Research — ZSTronics (Next.js 15 + Tailwind)

Research date: August 2026. Scope: custom-coded "service demo" animations for an AI automation agency site — an n8n-style workflow hero, email pipeline, agent/bot task processing, knowledge-graph "Company Brain", DevOps deploy pipeline, voice waveform, lead-gen funnel, P&L reconciliation, and chatbot conversation.

---

## 1. Executive Summary — Recommended Stack

| Concern | Recommendation |
|---|---|
| Primary library | **GSAP 3.13+** (now 100% free incl. all Club plugins) for timeline-choreographed "machine running" scenes; register `ScrollTrigger` + `DrawSVGPlugin` + `MotionPathPlugin` once, use the official **`useGSAP()`** hook from `@gsap/react` |
| Secondary library | **Motion** (`motion/react`, formerly framer-motion, MIT-licensed) for React-state-driven UI: enter/exit, layout animation, `AnimatePresence` for chat bubbles / list items, `useInView` triggers, spring counters |
| Rendering medium | **SVG for 7 of 9 service animations** (workflow, email, agents, DevOps, funnel, chatbot chrome, P&L layout); **Canvas 2D only for the knowledge graph and voice waveform** (and any ambient particle background) |
| Scroll | JS-driven (`ScrollTrigger` or Motion's `useScroll`) — **not** CSS `animation-timeline` as primary, because Firefox stable still ships it behind a flag (mid-2026); use CSS scroll-driven animations only as progressive enhancement with `@supports` |
| Performance rule | Animate **only `transform` and `opacity`** on DOM/SVG elements (plus `stroke-dashoffset`/`stroke-dasharray` on SVG strokes, which are cheap because they don't trigger layout); everything continuous or many-element goes to canvas |
| Accessibility | Single `useReducedMotion()` source of truth; reduced-motion users get static "completed state" diagrams with opacity-only fades, never a blank section |
| SSR safety | All animation components are `"use client"` leaf components; deterministic first paint (no `Math.random()` in render); heavy canvas scenes loaded via `next/dynamic` inside a client wrapper + `IntersectionObserver` mount gating |

Why two libraries is fine: GSAP core is ~23–26 kB gzipped and Motion via `LazyMotion` + `m` can be ~4.6 kB initial. Total animation payload stays under ~40 kB gzipped if you use `LazyMotion` and only load GSAP plugins you use. If you want to consolidate to one, GSAP alone can do everything here (it just makes chat-bubble enter/exit and layout animation more manual); Motion alone struggles with millisecond-choreographed multi-element timelines and has no DrawSVG/MotionPath equivalents as polished.

---

## 2. Library Landscape: Motion (framer-motion) vs GSAP, 2025–2026

### GSAP — licensing changed completely in 2025
- Webflow acquired GreenSock (Oct 2024) and made **GSAP 100% free as of April 30, 2025, including commercial use** and including **all previously paid Club plugins**: SplitText, MorphSVG, **DrawSVGPlugin**, ScrollTrigger, ScrollSmoother, InertiaPlugin, MotionPathPlugin helpers, etc. No license fee for client work. ([Webflow announcement](https://webflow.com/blog/gsap-becomes-free), [CSS-Tricks](https://css-tricks.com/gsap-is-now-completely-free-even-for-commercial-use/), [GSAP Standard License](https://gsap.com/community/standard-license/))
- This removes the historical reason to avoid GSAP plugins. DrawSVG (line drawing), MorphSVG (icon morphs) and MotionPathPlugin (dots traveling along bezier connectors) are exactly what ZSTronics's diagrams need.
- Imperative, framework-agnostic, timeline-based (`gsap.timeline()` with position parameters like `"-=0.3"`, labels, `repeat`, `repeatDelay`, stagger). Best-in-class for "a machine executes a sequence" storytelling — which is 90% of this site's brief.
- React integration: **`@gsap/react`'s `useGSAP()` hook** — a drop-in `useEffect`/`useLayoutEffect` replacement that wraps `gsap.context()`, auto-reverting every tween/timeline/ScrollTrigger created inside its scope on unmount (Strict-Mode/double-invoke safe). Scope selectors (`{ scope: containerRef }`) keep selector text local to the component. ([GSAP React docs](https://gsap.com/resources/React/))

### Motion (formerly Framer Motion; package `motion`, import from `motion/react`)
- Rebranded/spun out of Framer; **MIT licensed and explicitly irrevocable** — the open-source library is free; **Motion+** is an optional one-time-payment content pack (examples, premium components like Cursor/Ticker, visual editor), not a runtime license. ([motion.dev](https://motion.dev/), [Motion+](https://motion.dev/plus))
- Declarative, React-native: `initial`/`animate`/`exit` props, `AnimatePresence`, `layout` animations, `whileHover`/`whileInView`, gesture support, springs, `useScroll`/`useTransform`/`useMotionValue` (motion values bypass React re-renders).
- Bundle: full `motion` component tree-shakes to ~30–34 kB, but **`LazyMotion` + the `m` component gets initial cost to ~4.6 kB** (`domAnimation` features lazy-loaded), and `useAnimate` mini is ~2.3 kB. ([Reduce bundle size docs](https://motion.dev/docs/react-reduce-bundle-size), [LazyMotion](https://motion.dev/docs/react-lazy-motion))
- Where it wins for this project: chat message enter/exit, staggered card reveals, `whileInView` section triggers, spring-physics number counters via `useMotionValue` + `useTransform`, hover micro-interactions on service cards.
- Where GSAP wins: long multi-element looping timelines with precise offsets, SVG stroke drawing (DrawSVG handles browser edge cases), motion along a path, scrubbed scroll scenes (ScrollTrigger `scrub`, `pin`), and performance under dozens of simultaneously choreographed elements. ([Motion's own GSAP comparison](https://motion.dev/docs/gsap-vs-motion), [hontran.dev verdict](https://www.hontran.dev/blog/gsap-vs-framer-motion))

### Practical split for ZSTronics
- **GSAP + useGSAP**: all nine "service demo" diagram loops, scroll-scrubbed hero, SVG drawing, dots-along-paths.
- **Motion (`LazyMotion` + `m`)**: page-level reveals, card hovers, chat bubbles (`AnimatePresence`), counters, tab/accordion transitions.
- Register GSAP plugins once at module scope in a client-only `gsap-setup.ts` (NOT inside `useEffect` — duplicate registration issues under Strict Mode).

---

## 3. Scroll-Driven Animation: CSS `scroll-timeline` Status (mid-2026)

- **Chrome/Edge 115+**: shipped since 2023. **Safari 26 (Sept 2025)**: shipped, with threaded (off-main-thread) scroll-driven animations added in 26.4 and bug fixes through 26.5. **Firefox stable (152, mid-2026): still behind `layout.css.scroll-driven-animations.enabled`**, on by default only in Nightly; named an Interop 2026 priority so it will ship, but you cannot rely on it today. Global support ≈ 84%. ([MDN scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations), [MDN animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline), [Mozilla Connect thread](https://connect.mozilla.org/t5/ideas/implement-css-scroll-driven-animations-animation-timeline/idi-p/116931), [cydstumpel.nl](https://cydstumpel.nl/start-using-scroll-driven-animations-today/))
- Verdict for a client marketing site in 2026: **use JS scroll libraries as the baseline** (ScrollTrigger, or Motion `useScroll` + `useTransform`), optionally layering pure-CSS `animation-timeline: view()` effects (parallax accents, progress bars) inside `@supports (animation-timeline: view())` so Chrome/Safari users get free compositor-threaded extras and Firefox falls back gracefully.
- ScrollTrigger patterns that matter here: `scrub: true` (or a smoothing number like `scrub: 1`) ties timeline progress to scroll; `pin` for a sticky hero scene; `toggleActions: "play pause resume pause"` for enter-viewport playback; `ScrollTrigger.refresh()` after images/fonts settle (App Router layout shifts). ([useGSAP + ScrollTrigger guide](https://medium.com/@ccjayanti/guide-to-using-gsap-scrolltrigger-in-next-js-with-usegsap-c48d6011f04a), [Next.js 15 GSAP cleanup guide](https://medium.com/@thomasaugot/optimizing-gsap-animations-in-next-js-15-best-practices-for-initialization-and-cleanup-2ebaba7d0232))
- Also viable without any library: **`IntersectionObserver` to toggle a class / play a paused GSAP timeline** when a service section enters the viewport. This is the cheapest correct trigger for the eight below-the-fold service demos — don't scrub everything; scrub only the hero.

---

## 4. SVG Path / Line Animation Techniques

The workhorse techniques for every "pipeline" diagram on this site:

1. **Line drawing (self-drawing connectors)**: set `stroke-dasharray = stroke-dashoffset = pathLength`, animate `stroke-dashoffset → 0`. Get length via `path.getTotalLength()`, or skip measurement entirely by setting the SVG attribute `pathLength="1"` on the path and animating dashoffset from 1 → 0 (normalized — no JS measurement, SSR-friendly, no hydration mismatch from client-measured lengths). ([Jake Archibald](https://jakearchibald.com/2013/animated-line-drawing-svg/), [CSS-Tricks](https://css-tricks.com/svg-line-animation-works/))
   - With GSAP: `DrawSVGPlugin` — `gsap.from(".wire", { drawSVG: 0 })` handles measurement + browser quirks. Now free.
   - With Motion: `<m.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />` — Motion's `pathLength` prop does the normalized-dash trick for you.
2. **Marching-ants "data flowing" effect**: a dashed stroke (`stroke-dasharray: 6 8`) with `stroke-dashoffset` animated in an infinite linear loop — the classic n8n/React Flow "active edge" look. Trivial in pure CSS keyframes; extremely cheap for a handful of edges.
3. **Packet/dot traveling along a path**: three options, best-first for this project:
   - **GSAP MotionPathPlugin**: `gsap.to(dot, { motionPath: { path: "#edge1", align: "#edge1", alignOrigin: [0.5, 0.5] }, repeat: -1 })` — timeline-sequenceable, so a packet can arrive exactly when the next node "lights up".
   - **SMIL `<animateMotion>`**: zero-JS, well supported, and notably what React Flow's `AnimatedSvgEdge` component uses; React Flow's team documented that **`animateMotion` outperforms `stroke-dasharray` animation at scale** (dasharray repaints got janky on large graphs). Fine for decorative loops; hard to sync to a JS timeline. ([React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges), [Liam ERD / ROUTE06 perf writeup](https://liambx.com/blog/tuning-edge-animations-reactflow-optimal-performance))
   - CSS `offset-path`: supported in all modern browsers, good for simple cases.
4. **Node "lighting up"**: animate `opacity`, `transform: scale()`, and a `filter: drop-shadow()`-free glow (pre-render the glow as a second blurred shape and fade it in — animating `filter` is expensive; cross-fading a pre-blurred `<circle>` is compositor-cheap).
5. **Icon morphs** (e.g., envelope → checkmark): GSAP `MorphSVGPlugin` (free now) or simple cross-fade of two paths.
6. Keep SVGs **inline in JSX** (not `<img>`) so elements are individually targetable; give every animatable element a stable id/class; set `viewBox` and let width be fluid.

---

## 5. Canvas Particle / Graph Systems

- Use Canvas 2D when element count exceeds ~50–100 continuously-moving items or when per-frame geometry changes (graph physics, waveforms, particles). DOM/SVG nodes each carry style/layout overhead; canvas is one paint surface.
- Core optimizations ([MDN Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas), [web.dev OffscreenCanvas](https://web.dev/articles/offscreen-canvas)):
  - Scale the backing store by `devicePixelRatio` (cap at 2 to avoid 3× retina cost): `canvas.width = cssW * dpr; ctx.scale(dpr, dpr)`.
  - Batch draws: one `beginPath()` for all same-styled particles; avoid per-particle `save()/restore()` and shadowBlur (very slow) — pre-render glowing sprites to an offscreen canvas once and `drawImage` them.
  - Pre-render static layers (grid, labels) to an offscreen canvas; blit each frame.
  - `OffscreenCanvas` + Worker moves rendering off the main thread — worth it only for the knowledge graph if it grows past a few hundred nodes; overkill for decorative scenes.
  - Pause when offscreen (`IntersectionObserver`) and when `document.hidden` (rAF auto-pauses on hidden tabs, but IO gating also saves battery for scrolled-past sections).
- Object pooling: preallocate particle arrays (or typed arrays for x/y/vx/vy) — zero GC churn per frame.
- For the force graph specifically, **`force-graph` / `react-force-graph-2d` (vasturiano)** is the standard: d3-force physics + canvas rendering, built-in zoom/pan/drag/hover, and an auto-pause optimization that stops redrawing when the simulation cools (disable via `autoPauseRedraw: false` if you keep ambient motion). Disable `enablePointerInteraction` for maximum perf if the graph is decorative. ([react-force-graph](https://github.com/vasturiano/react-force-graph), [force-graph](https://github.com/vasturiano/force-graph)) Alternative: hand-rolled `d3-force` simulation + own canvas draw (~8 kB, full visual control, my recommendation for the Obsidian look — details in §10.4).

---

## 6. `requestAnimationFrame` Patterns in React (2025)

Canonical hook pattern ([CSS-Tricks rAF + hooks](https://css-tricks.com/using-requestanimationframe-with-react-hooks/), [Jakub Arnold on useLayoutEffect](https://blog.jakuba.net/request-animation-frame-and-use-effect-vs-use-layout-effect/)):

```tsx
function useAnimationLoop(draw: (dt: number, t: number) => void, running = true) {
  const rafId = useRef<number>(0);
  const last = useRef<number>(0);
  const drawRef = useRef(draw);
  drawRef.current = draw;               // always-fresh callback, no effect re-run

  useEffect(() => {
    if (!running) return;
    const loop = (t: number) => {
      const dt = Math.min(t - (last.current || t), 32); // clamp: tab-switch spike guard
      last.current = t;
      drawRef.current(dt, t);
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId.current);   // ALWAYS cancel on unmount
  }, [running]);
}
```

Key rules:
- **Never store per-frame values in `useState`** — a 60 fps `setState` re-renders the component 60×/s. Keep simulation state in `useRef` (or module-level objects) and draw imperatively to canvas / mutate `style.transform` directly. Only lift to React state on discrete events (step changed, animation finished).
- Cleanup via the returned `cancelAnimationFrame` is mandatory — React 18/19 Strict Mode double-invokes effects in dev; the pattern above survives it (second mount restarts cleanly).
- `useLayoutEffect` only if you must measure/paint before first frame (prevents one-frame flash); otherwise `useEffect`. For SSR-shared code use the isomorphic-layout-effect trick (what `useGSAP` does internally).
- Time-based, not frame-based movement: multiply velocities by `dt` so 120 Hz displays and throttled 30 fps phones show the same speed.
- Drive `running` from `IntersectionObserver` + `document.visibilityState` + `prefers-reduced-motion` so loops exist only while visible and wanted.
- If GSAP is present, prefer `gsap.ticker.add(fn)` over a raw rAF loop for canvas scenes — one shared ticker, synced with GSAP timelines, `lagSmoothing` built in.

---

## 7. Performance Budget

Targets: 60 fps sustained; main-thread animation work < 4 ms/frame; no long tasks > 50 ms during scroll; Lighthouse TBT unaffected by animations (defer heavy init); CLS 0 from animations (never animate layout-affecting properties).

Rules ([web.dev/MDN consensus, 2025 guides](https://www.animationweb.app/blog/web-animation-performance-guide), [cr0x.net transform/opacity rules](https://cr0x.net/en/css-animations-performance-rules/)):
- **DOM/SVG: animate `transform` and `opacity` only.** Never `width/height/top/left/margin/padding/box-shadow/background-color/font-size` — those trigger layout and/or expensive paint every frame. `translate/scale/rotate` + `opacity` run on the compositor thread.
- SVG caveat: `transform` on SVG child elements is repainted, not always composited, but is still cheap at this scale (tens of elements). `stroke-dashoffset` is paint-only — fine for a handful of paths, avoid on dozens simultaneously (the React Flow finding in §4).
- `will-change: transform` (or `translateZ(0)`) on the few elements that animate on scroll — sparingly; every promoted layer costs GPU memory, and dozens of promoted surfaces degrade performance. Add it just-before animating, remove after, or limit to persistent hero elements.
- Batch DOM reads/writes; never interleave `getBoundingClientRect()` with style writes in a loop (layout thrashing). GSAP and Motion both batch internally — hand-rolled code must too.
- Avoid animating `filter: blur()/drop-shadow()` and large `backdrop-filter` surfaces per-frame. Pre-render glows (see §4/§5).
- Budget the page: at most **one continuously-running canvas loop visible at a time** (IO-gate the rest); looping SVG timelines are cheap but pause them offscreen too (`ScrollTrigger`'s `toggleActions` or IO).
- Test on a mid-tier Android via Chrome DevTools 4× CPU throttle; use the Performance panel's "Rendering → Paint flashing" to confirm diagram loops aren't repainting whole sections.
- `content-visibility: auto` on below-fold service sections keeps their render cost out of initial load.

---

## 8. `prefers-reduced-motion`

- One source of truth: Motion's `useReducedMotion()` (SSR-safe — returns `null`/false on server, resolves in effect) or a tiny custom `matchMedia('(prefers-reduced-motion: reduce)')` hook with change-listener. Gate GSAP timelines and canvas loops with the same hook; additionally `gsap.matchMedia()` can scope tweens: `mm.add("(prefers-reduced-motion: no-preference)", () => { /* timelines */ })` — auto-reverts when the user flips the OS setting live. ([Motion accessibility docs](https://motion.dev/docs/react-accessibility), [Josh Comeau](https://www.joshwcomeau.com/react/prefers-reduced-motion/))
- Policy for ZSTronics (reduce, don't remove — a blank hero reads as broken):
  - Diagrams render in their **completed/steady state** (all nodes lit, connectors drawn, checkmarks shown) with at most gentle opacity cross-fades. The information (how the service works) survives; the motion doesn't.
  - Kill: infinite loops (marching ants, particles, waveform oscillation, traveling dots), parallax, scroll-scrubbing, auto-playing typewriter.
  - Keep: opacity fades ≤ 300 ms, focus/hover color changes.
  - Counters: jump straight to final numbers.
- Also add the CSS belt-and-braces global (catches pure-CSS keyframe loops even if JS gating is missed):
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
  }
  ```
- `MotionConfig reducedMotion="user"` wraps the app for Motion components (auto-disables transform animations, keeps opacity).

---

## 9. SSR / Hydration Pitfalls — Next.js 15 App Router

- **Both libraries are client-side.** Every animated component needs `"use client"`. Keep the directive on small leaf components (e.g. `HeroWorkflowAnimation.tsx`), not on page/layout — pages stay Server Components, so copy/SEO content still SSRs. ([Framer Motion + Next 14 workaround writeup](https://medium.com/@dolce-emmy/resolving-framer-motion-compatibility-in-next-js-14-the-use-client-workaround-1ec82e5a0c75), [Build With Umar — GSAP & Motion in Next 15](https://buildwithumar.com/blogs/nextjs-animations-optimization))
- **Hydration mismatch sources to avoid** ([2026 hydration checklist](https://medium.com/@blogs-world/next-js-hydration-errors-in-2026-the-real-causes-fixes-and-prevention-checklist-4a8304d53702)):
  - `Math.random()` / `Date.now()` in render (particle positions, waveform bar heights). Fix: seed from array index with a deterministic pseudo-random (`const h = Math.sin(i * 999) * 10000; h - Math.floor(h)`), or generate positions only in `useEffect` after mount.
  - Measuring in render (`getTotalLength`, `window.innerWidth`). Fix: `pathLength="1"` normalization (§4), or measure in effects.
  - `typeof window` branches that change rendered output between server and client.
  - framer-motion layout animations historically emitted differing `data-projection-id`s — largely fixed in current Motion, but don't use `layout` on components that SSR meaningful content; `suppressHydrationWarning` is a last resort, not a fix.
- **First-paint flash (FOUC of un-animated state)**: with `initial={{ opacity: 0 }}`, SSR'd HTML is visible until hydration then snaps to opacity 0 and animates — a flash on slow connections. Options: render the initial hidden state via CSS class that JS removes (GSAP `gsap.set` in `useGSAP` + CSS `.js-invisible`), accept it for below-fold items (IO-triggered `whileInView` never flashes for elements not yet scrolled to), or keep hero copy visible and animate only the diagram layer, which SSRs as its static completed state (best for SEO/LCP anyway).
- **Heavy scenes → `next/dynamic`**: `const Brain = dynamic(() => import('./CompanyBrain'), { ssr: false, loading: () => <StaticBrainSVG/> })` — note in App Router, `ssr: false` is only allowed **inside a Client Component**, so wrap it. This defers d3-force/canvas code past hydration and out of the first bundle. ([next/dynamic SSR pitfalls](https://dev.to/snaka/avoiding-ssr-pitfalls-using-nextdynamic-in-your-nextjs-app-a4o))
- **GSAP specifics**: register plugins at module scope once; `useGSAP(() => {...}, { scope: ref })` for auto-cleanup (Strict Mode safe); call `ScrollTrigger.refresh()` after fonts/images settle (or use `ScrollTrigger.config({ ignoreMobileResize: true })` + `refreshPriority`); with App Router client-side navigation, `useGSAP` cleanup handles killed triggers on route change. ([Thomas Augot — Next 15 GSAP init/cleanup](https://medium.com/@thomasaugot/optimizing-gsap-animations-in-next-js-15-best-practices-for-initialization-and-cleanup-2ebaba7d0232), [gsap.com/resources/React](https://gsap.com/resources/React/))
- **Lenis smooth scrolling** (optional aesthetic): integrate via `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`; keep it out of MVP — it adds jank risk on low-end devices and fights `prefers-reduced-motion`.

---

## 10. Per-Service Animation Approaches

General architecture for all nine: each is a self-contained `"use client"` component rendering an inline SVG (or canvas) sized by `viewBox`, with a GSAP timeline built in `useGSAP`, played/paused by an `IntersectionObserver` (or ScrollTrigger `toggleActions`), gated by `useReducedMotion`, looping with a 1.5–2 s `repeatDelay` so it reads as a demo, not a screensaver. Shared design tokens (node fill, wire color, glow color) come from CSS variables so Tailwind dark theme flows through (`stroke="var(--wire)"`).

### 10.1 Hero — n8n-style node workflow executing
- **Medium**: inline SVG. 5–7 rounded-rect nodes (trigger → AI → branch → actions) laid out by hand in a fixed `viewBox` (no need for a layout engine — do NOT pull in React Flow (~50 kB+) for a non-interactive hero; hand-rolled SVG mimics its look at near-zero cost).
- **Library**: GSAP master timeline + MotionPathPlugin + DrawSVG.
- **What animates**: (1) connectors draw themselves in (DrawSVG / `pathLength` trick) on load; (2) execution loop: trigger node pulses (`scale` 1→1.08→1 + glow layer opacity), a data-packet dot travels the bezier edge (MotionPathPlugin), receiving node lights up, status chip flips "queued → running → done" (small text/opacity swaps), repeat down the chain with timeline offsets; (3) active edges get the marching-ants dashed overlay (CSS keyframes on `stroke-dashoffset`) toggled by adding a class at the right timeline moment; (4) subtle idle: ambient dot grid background (pure CSS, static under reduced motion).
- **Scroll**: hero plays automatically on load (not scroll-scrubbed) so LCP content isn't hostage to scrolling; optionally ScrollTrigger-pin a second "how it works" retelling further down.
- Performance: ~15 animated SVG elements, all transform/opacity/dashoffset — trivially 60 fps.

### 10.2 Email automation pipeline (received → classified → drafted → sent)
- **Medium**: inline SVG, horizontal 4-stage pipeline (mailbox → classifier tags → draft doc → paper-plane), stations connected by wires.
- **Library**: GSAP timeline with labels per stage.
- **What animates**: envelope icon slides in (`x` + opacity) to stage 1; classifier stage shows 2–3 tag chips ("Support", "Invoice", "Lead") flicking through (rapid opacity/y stagger) before one locks in with a scale-pop; drafting stage: 3–4 skeleton text lines wipe in left-to-right (each line is a `<rect>` scaling `scaleX` 0→1 from left origin, transform-only — reads as typing without per-character cost); send stage: paper-plane icon morphs/launches along a small arc (MotionPath), then a green check draws itself (DrawSVG on a checkmark path). Envelope "travels" between stations as a dot-with-icon along the wire. Loop with new envelope every cycle; stagger 2–3 envelopes at different phases for a "pipeline under load" feel.
- Reduced motion: all four stages shown completed with check states.

### 10.3 Bots / agents processing tasks
- **Medium**: SVG for the agents + DOM (Tailwind-styled) for the task queue list; Motion `AnimatePresence` shines here.
- **Library**: Motion for the queue (layout animations reorder list items as tasks complete — `layout` prop gives free FLIP), GSAP or Motion for agent pulses.
- **What animates**: left column = task cards entering a queue (`initial={{opacity:0, y:8}}`, `AnimatePresence` exit on completion); center = 3 agent avatars (hexagon/robot glyphs) with "thinking" pulse (looping scale/glow) and a thin progress ring (SVG circle `stroke-dashoffset` sweep) while holding a task; task card flies from queue to agent (Motion `layoutId` shared-element transition — the card visually travels), spins its ring, gets a check, exits to a "done" stack with count ticking up. Randomize (deterministically seeded) task durations so agents visibly work in parallel.
- This one benefits most from Motion because it's list/state-shaped rather than diagram-shaped.

### 10.4 Knowledge-graph "Company Brain" (Obsidian graph view style)
- **Medium**: **Canvas 2D** — the only correct choice for 60–150 nodes with physics. SVG DOM would jank on mobile.
- **Library**: `d3-force` (only `forceSimulation`, `forceManyBody`, `forceLink`, `forceCenter`, `forceCollide` — ~8 kB tree-shaken) + hand-rolled canvas draw in a rAF/`gsap.ticker` loop; or `react-force-graph-2d` if you want zoom/pan/hover for free (heavier ~70 kB with deps; fine if lazy-loaded). Recommendation: hand-rolled d3-force for exact Obsidian aesthetics + smallest payload; `ssr: false` dynamic import either way.
- **What animates**: nodes (filled circles, radius by "importance", pre-rendered glow sprite for hover/active) drift under low-alpha simulation (`simulation.alphaTarget(0.02)` keeps gentle perpetual float); links = 1 px lines with distance-based opacity; **"knowledge being added" story**: every ~2 s a new node spawns at a source point ("Docs", "Slack", "Email" labels at edges), flies in, links draw to related nodes (animate line draw by interpolating endpoint), neighborhood briefly brightens — a ripple of highlight propagating one hop (per-node highlight timer decaying each frame). Cap at ~120 nodes, recycle oldest. Optional pointer interaction: nearest-node highlight via quadtree lookup (d3-quadtree) — skip drag to keep it decorative and cheap.
- Performance: pool nodes; one `beginPath` per link batch per opacity bucket; DPR cap 2; IO-pause offscreen; `document.hidden` pause. Reduced motion: freeze simulation after initial settle (render one static layout), no spawning.

### 10.5 DevOps pipeline deploying
- **Medium**: inline SVG horizontal CI/CD pipeline: commit node → build → test → deploy → prod (server/cloud icon), with a terminal-style log panel (DOM) underneath.
- **Library**: GSAP timeline; log lines with a tiny custom stagger.
- **What animates**: commit dot enters (git-branch icon pulses); each stage is a circle that fills (progress ring via `stroke-dashoffset`) then pops a check (DrawSVG tick); connector between stages fills with color (`scaleX` on an overlay line, transform-only) as the "build artifact" dot travels it; test stage briefly shows 3 mini check rows appearing (stagger); deploy stage: rocket/box icon arcs to the prod node, prod node glow ramps + "v2.4.1 live" badge fades in; log panel prints terse lines ("✓ build 34 s", "✓ 128 tests", "→ deploying…") — each line is one element fading/translating in (no per-character typing here; keep typewriter for the chatbot). Occasionally (every 3rd loop) a test "fails" red then auto-retries green — sells the "self-healing automation" story.
- All transform/opacity/dashoffset; ~20 elements.

### 10.6 Voice-agent waveform
- **Medium**: **Canvas 2D** for a Siri-style layered sine ribbon, or DOM/SVG bars if you choose the simpler equalizer look. Recommendation: canvas sine ribbon — distinctive, and cheap (3 translucent sine paths, ~200 points each, redrawn per frame). The bar version: ~24 SVG/DOM bars animating `scaleY` (transform-only) with per-bar phase offset — GSAP with `stagger: { each: 0.05, from: "center", yoyo: true, repeat: -1 }` or even pure CSS keyframes with `animation-delay` per bar. ([siriwave reference](https://www.cssscript.com/siri-audio-waveform/), [CSS bar visualizer](https://codeshack.io/css-audio-wave-visualizer/), [ElevenLabs UI waveform](https://ui.elevenlabs.io/docs/components/waveform))
- **No Web Audio API needed** — it's a fake driven by summed sines: `y = Σ Aᵢ·sin(kᵢx + ωᵢt) · envelope(x)`, with amplitude modulated to mimic speech cadence (bursts + pauses via a slow noise function). Deterministic, no mic permissions, SSR-safe (canvas only paints post-mount).
- **What animates**: waveform "listens" (low amplitude) → "user speaks" (chat bubble appears, amplitude spikes in bursts) → "agent replies" (different color ribbon takes over + short transcript line types in). Sequence the phases with a GSAP timeline mutating the amplitude target the canvas loop eases toward (`amp += (target - amp) * 0.1`).
- Reduced motion: static mid-amplitude waveform snapshot + transcript shown.

### 10.7 Lead-gen funnel filling
- **Medium**: inline SVG funnel (3–4 trapezoid segments) + dots as leads. DOM overlay for stage counts.
- **Library**: GSAP + MotionPathPlugin (dots follow slightly-curved fall paths); counters per §10.8 technique.
- **What animates**: lead dots spawn at top from source icons (ads/search/social logos fade-pulse as they emit), fall into the funnel along varied bezier paths with slight ease-in; funnel segments have a "liquid fill" — a clipped `<rect>` inside each trapezoid's `clipPath` rising via `translateY` (transform-only, the clip does the shaping); some dots exit at sides mid-funnel (drop-off — honest and visually interesting), survivors reach the bottom and pop into a "meeting booked" card stack; per-stage conversion counters tick up (`textContent` snap). Continuous gentle emission (2–3 dots/s, pooled ~20 dot elements reused).
- Alternative: full canvas if you want 100+ dots; unnecessary — 20 pooled SVG circles animating transform reads perfectly.

### 10.8 P&L numbers reconciling
- **Medium**: DOM — a styled ledger table/card (Tailwind), because this is typography, and `tabular-nums` (font-variant-numeric) is essential so ticking digits don't jitter width.
- **Library**: either GSAP (`gsap.to(obj, { value: end, snap: { value: 0.01 }, onUpdate: () => el.textContent = fmt(obj.value) })`) or Motion (`useMotionValue` + `animate(mv, end)` + `useTransform(mv, v => fmt(v))` rendered via `<m.span>{formatted}</m.span>` — motion values skip React re-renders). Both are the standard 2025 patterns. ([GSAP counter threads](https://gsap.com/community/forums/topic/36099-animated-counter-increment/), [Chris Soul GSAP numbers](https://www.chris9soul.com/blog/animate-numbers-gsap/))
- **What animates**: rows of line items fade in staggered; amounts count up with `Intl.NumberFormat` formatting; a "reconciling" pass — a soft highlight bar sweeps down rows (translateY of an absolutely-positioned gradient strip), each row gets a small green check as it's matched; two mismatched rows flash amber, their numbers re-tick to corrected values, delta badge ("-$1,240 found") pops; bottom line: Net total counts to final value with a spring settle and an underline that draws in (scaleX). Optionally a mini sparkline (single SVG path, DrawSVG) rising alongside.
- Trigger once on `whileInView` / IO (`once: true`) — counters shouldn't loop; a small "replay" affordance is nicer than auto-repeat here.

### 10.9 Chatbot conversation playing out
- **Medium**: DOM (Tailwind chat UI in a device-style frame) — real text for SEO if you SSR the final transcript (render full conversation server-side; client animation initially hides and replays it — hide via JS-added class to avoid the no-JS blank state).
- **Library**: Motion — `AnimatePresence` + staggered bubble entry is exactly its sweet spot.
- **What animates**: bubbles appear alternating sides (`initial={{opacity:0, y:10, scale:0.98}}`, spring); typing indicator (3 bouncing dots — pure CSS keyframes on `translateY`, `animation-delay` 0/0.15/0.3 s) precedes each bot reply; bot replies stream in with a typewriter effect — implement by revealing pre-rendered text via an animated character-count state driven from a motion value (`useMotionValue(0)` + `useTransform(count, v => text.slice(0, Math.round(v)))`) at ~30–40 chars/s, not per-character DOM nodes; quick-reply chips pop in staggered after; one exchange shows the bot doing something (inline mini-card: "✓ Order #8412 refunded" sliding in — connects chat to automation value). Auto-scroll container via animating `scrollTop` (or `translateY` of an inner track to keep it compositor-only). Loop: conversation resets with a crossfade after a pause.
- Reduced motion: full transcript visible immediately, no typewriter.

---

## 11. Implementation Checklist

1. `npm i gsap @gsap/react motion` (+ `d3-force` for the brain). Create `lib/gsap.ts` (client-only) registering ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, MorphSVGPlugin once at module scope.
2. Build shared hooks: `useReducedMotionSafe()`, `useInViewPlay(ref)` (IO + visibility), `useAnimationLoop(draw, running)` (§6).
3. Wrap app in `<MotionConfig reducedMotion="user">` + `<LazyMotion features={domAnimation} strict>`; use `m.` components only.
4. Every service demo = `"use client"` leaf; heavy canvas demos behind `next/dynamic({ ssr:false })` inside a client wrapper, with a static SVG snapshot as `loading` fallback (doubles as the reduced-motion state).
5. Deterministic randomness only (seeded), `pathLength="1"` for all line draws, `tabular-nums` on all counters.
6. Perf pass: DevTools 4× CPU throttle + paint-flashing; confirm only one canvas loop runs at a time; check `will-change` count.
7. A11y pass: OS reduce-motion toggle live-tested (both libraries + CSS fallback block); ensure diagrams have `role="img"` + `aria-label` describing the service, and decorative loops are `aria-hidden` where a text alternative exists nearby.

---

## Sources

- [Webflow: GSAP becomes 100% free](https://webflow.com/blog/gsap-becomes-free) · [CSS-Tricks: GSAP now completely free](https://css-tricks.com/gsap-is-now-completely-free-even-for-commercial-use/) · [GSAP Standard License](https://gsap.com/community/standard-license/)
- [Motion (motion.dev)](https://motion.dev/) · [Motion: GSAP vs Motion comparison](https://motion.dev/docs/gsap-vs-motion) · [Motion+ (paid content, MIT code)](https://motion.dev/plus) · [Reduce bundle size](https://motion.dev/docs/react-reduce-bundle-size) · [LazyMotion](https://motion.dev/docs/react-lazy-motion) · [Motion accessibility / useReducedMotion](https://motion.dev/docs/react-accessibility)
- [GSAP vs Framer Motion honest verdict (hontran.dev)](https://www.hontran.dev/blog/gsap-vs-framer-motion) · [Semaphore comparison](https://semaphore.io/blog/react-framer-motion-gsap) · [pkgpulse bundle comparison](https://www.pkgpulse.com/compare/framer-motion-vs-gsap)
- [MDN: CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) · [MDN: animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline) · [Mozilla Connect: Firefox scroll-driven animations status](https://connect.mozilla.org/t5/ideas/implement-css-scroll-driven-animations-animation-timeline/idi-p/116931) · [Cyd Stumpel: start using scroll-driven animations](https://cydstumpel.nl/start-using-scroll-driven-animations-today/)
- [Jake Archibald: animated line drawing in SVG](https://jakearchibald.com/2013/animated-line-drawing-svg/) · [CSS-Tricks: how SVG line animation works](https://css-tricks.com/svg-line-animation-works/)
- [React Flow: animating edges](https://reactflow.dev/examples/edges/animating-edges) · [React Flow: Animated SVG Edge component](https://reactflow.dev/ui/components/animated-svg-edge) · [ROUTE06/Liam ERD: tuning React Flow edge animation performance](https://liambx.com/blog/tuning-edge-animations-reactflow-optimal-performance)
- [MDN: Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) · [web.dev: OffscreenCanvas](https://web.dev/articles/offscreen-canvas)
- [react-force-graph (vasturiano)](https://github.com/vasturiano/react-force-graph) · [force-graph (canvas)](https://github.com/vasturiano/force-graph)
- [CSS-Tricks: requestAnimationFrame with React Hooks](https://css-tricks.com/using-requestanimationframe-with-react-hooks/) · [Jakub Arnold: rAF and useEffect vs useLayoutEffect](https://blog.jakuba.net/request-animation-frame-and-use-effect-vs-use-layout-effect/)
- [Web Animation Performance guide 2025](https://www.animationweb.app/blog/web-animation-performance-guide) · [cr0x.net: transform/opacity rules and pitfalls](https://cr0x.net/en/css-animations-performance-rules/)
- [Josh Comeau: accessible animations in React](https://www.joshwcomeau.com/react/prefers-reduced-motion/) · [OpenReplay: prefers-reduced-motion](https://blog.openreplay.com/prefers-reduced-motion-accessible-animation/)
- [Thomas Augot: GSAP in Next.js 15 — init and cleanup](https://medium.com/@thomasaugot/optimizing-gsap-animations-in-next-js-15-best-practices-for-initialization-and-cleanup-2ebaba7d0232) · [GSAP official React guide](https://gsap.com/resources/React/) · [useGSAP + ScrollTrigger in Next.js](https://medium.com/@ccjayanti/guide-to-using-gsap-scrolltrigger-in-next-js-with-usegsap-c48d6011f04a)
- [Next.js hydration errors — 2026 checklist](https://medium.com/@blogs-world/next-js-hydration-errors-in-2026-the-real-causes-fixes-and-prevention-checklist-4a8304d53702) · [Framer Motion + Next.js "use client" workaround](https://medium.com/@dolce-emmy/resolving-framer-motion-compatibility-in-next-js-14-the-use-client-workaround-1ec82e5a0c75) · [next/dynamic SSR pitfalls](https://dev.to/snaka/avoiding-ssr-pitfalls-using-nextdynamic-in-your-nextjs-app-a4o) · [Build With Umar: GSAP & Motion in Next.js 15](https://buildwithumar.com/blogs/nextjs-animations-optimization)
- [siriwave.js (Siri-style canvas waveform)](https://www.cssscript.com/siri-audio-waveform/) · [CodeShack: CSS audio wave visualizer](https://codeshack.io/css-audio-wave-visualizer/) · [ElevenLabs UI waveform component](https://ui.elevenlabs.io/docs/components/waveform)
- [GSAP forums: animated counters](https://gsap.com/community/forums/topic/36099-animated-counter-increment/) · [Chris Soul: count up numbers with GSAP](https://www.chris9soul.com/blog/animate-numbers-gsap/)
