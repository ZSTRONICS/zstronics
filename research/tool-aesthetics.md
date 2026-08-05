# Tool Aesthetics Research — Authentic Visual Language for ZSTronics Animations

Research date: 2026-08-06.
Purpose: give the website build team enough precise visual detail to create **original, "inspired-by" animations** that instantly read as authentic to anyone who actually uses n8n, Obsidian, OpenClaw, Make, Zapier, LangGraph, terminals, and Grafana — without copying any logo or trademark.

Confidence notes: values marked **[sourced]** come from official docs / design-system documentation fetched during research. Values marked **[approx]** are close observational estimates from product familiarity — safe to use for a stylized animation (which should NOT be pixel-identical anyway, see Legal section).

---

## 1. n8n — Node Editor Visual Language

n8n's editor (the "canvas") is the single most recognizable automation-tool UI right now. The current canvas (n8n 1.x) is built on **Vue Flow** (`Canvas.vue` hosts Vue Flow, `CanvasNode.vue` renders each node) **[sourced — DeepWiki n8n repo]**. Recreate the *feel* of these elements:

### 1.1 Canvas background
- A flat, near-white canvas covered in a **regular dot grid** ("the canvas is the gray dotted grid background" — n8n docs) **[sourced]**.
- Light theme: background ≈ `#f7f7f8`–`#f2f2f4`, dots a slightly darker gray ≈ `#d6d6dd` **[approx]**.
- Dark theme: deep desaturated navy-gray ≈ `#2d2e3a`, dots ≈ `#43445a` **[approx]**.
- Dot spacing ≈ **16–20 px** at zoom 1.0, dot radius ≈ **1 px**. The grid scales with zoom **[approx]**.
- SVG recipe: `<pattern id="dots" width="18" height="18"><circle cx="1" cy="1" r="1" fill="#d6d6dd"/></pattern>` on a full-bleed rect. This alone makes a canvas read as "n8n-like" to practitioners.

### 1.2 Nodes
- **Roughly square rounded rectangles**, ≈ **96–100 px** per side at zoom 1.0, with border radius ≈ **8 px** **[approx]**.
- Fill: white (light theme) / dark slate ≈ `#414258` (dark theme). Border: ≈ **2 px** light gray `#d5d8dd`; selected nodes get a darker/colored border **[approx]**.
- A single **centered app icon** (≈ 36–44 px) is the node's whole face — Gmail's envelope, a spreadsheet glyph, a brain/sparkle for AI, code brackets for Code node. n8n's own node guidelines say node authors don't style anything — "all nodes use n8n's node UI elements... you don't need to consider style details such as colors, borders" **[sourced]** — which is why every n8n canvas looks so uniform.
- **Node name label sits BELOW the node**, centered, ~12–13 px dark-gray text (not inside the box) **[approx]**. This is a strong authenticity tell — Make/Zapier put labels differently.
- **Trigger nodes are shaped differently: the left side is rounded into a half-pill / "D-mirrored" shape** (large left border-radius ≈ 40–50 px, normal 8 px on the right), often with a small lightning-bolt badge **[approx — well-known n8n convention]**. Include one per animated workflow; users notice.
- **Ports**: small input handle on the left edge, small round output dot (~8 px) on the right edge. Dragging from the right dot to the next node's left dot creates a connection ("drag from the right dot of one node to the left dot of the next" — n8n docs) **[sourced]**. Unconnected outputs show a small **`+` button** at the end of a short stub line **[approx]**.
- **Sticky notes**: pale-yellow rounded rectangles (≈ `#fff6d6`) with heading text, placed behind node groups to annotate sections — extremely common in real screenshots of production workflows **[approx]**.

### 1.3 Connections (edges)
- **Smooth horizontal bezier curves**: leave the source port horizontally, S-curve to the target port. Stroke ≈ **2 px**, mid-gray ≈ `#b1b6bd` (light) / `#5c5d75` (dark) **[approx]**.
- SVG recipe: `M x1,y1 C x1+dx,y1 x2-dx,y2 x2,y2` with `dx ≈ 0.5 * |x2 - x1|` (clamped to ~40 px min). That control-point rule reproduces the n8n curve feel exactly.
- Hovered/selected edges thicken and darken slightly. Backward (loop) connections route around nodes with the same curve language.

### 1.4 Execution animation — the money shot
This is what makes an animation read as "these people run real workflows":
1. **Running state**: the workflow executes left-to-right; the currently running node shows a **spinner/pulse indicator**, and the active connection shows a **moving dashed stroke flowing in the data direction** (n8n community threads describe the "execution animation"/"processing animation" traveling on connections while running) **[sourced existence, approx styling]**.
   - SVG recipe: `stroke-dasharray: 6 6;` + `@keyframes flow { to { stroke-dashoffset: -12; } }` at ~0.4–0.6 s per cycle — or animate a small bright dot along the path with `<animateMotion>`.
2. **Success state**: each completed node gets a **small green circular badge with a white checkmark at its top-right corner**; edges that carried data turn **green** and show a tiny pill label with the item count — e.g. **"1 item"**, **"3 items"** **[approx — canonical n8n behavior]**. n8n's success green ≈ `#2ea36f`–`#29a568` **[approx]**.
3. **Error state** (great for a "we fix broken automations" beat): node gets a **red warning badge** (triangle/exclamation), edge stays gray; error red ≈ `#ea1f30`-family **[approx]**.
4. Sequence the animation: trigger fires → pulse travels edge 1 → node 2 spins ~400 ms → green tick pops (scale 0→1 with slight overshoot) → item-count pill fades in → pulse continues. A 4–6 node cascade over ~4 s, looping, is ideal.

### 1.5 Color system & typography
- UI primary (buttons like "Test workflow", selected states): **`--color-primary` = HSL(6.9, 100%, 67.6%) ≈ `#FF6D5A`** (orange-red) **[sourced — n8n-design-system]**.
- Secondary: **HSL(247.4, 100%, 65.1%) ≈ `#634DFF`** (violet) **[sourced]**.
- Text: dark `#555` (HSL 0,0%,33.3%), muted grays for secondary text **[sourced]**.
- Brand/logo color context: n8n's logo/brand mark uses Brand Black `#040506` on light and white on dark per their brand guidelines **[sourced]** — but remember we are NOT reproducing the logo (see §5). The widely-recognized n8n "raspberry" `#EA4B71` appears in marketing; use a *different* accent in our animation.
- Typography: **`--font-family: 'Open Sans', sans-serif`**; sizes 12/13/14/16 px; weights 400/600 **[sourced — n8n-design-system typography]**. Using any clean humanist sans at 12–13 px for node labels is enough.

### 1.6 Authenticity checklist for the SVG build
Dot grid ✓ half-pill trigger node ✓ square icon-nodes with labels underneath ✓ horizontal bezier with `+` stubs ✓ moving dash pulse ✓ green corner ticks ✓ "n items" pills ✓ one yellow sticky note ✓ — with all eight present, any n8n user will recognize it in under a second.

---

## 2. Obsidian Graph View — for the "Company Brain" animation

### 2.1 Rendering model
- Notes are **nodes drawn as plain filled circles**; internal links are **edges drawn as thin lines**. "Node size is proportional to the number of references to that node" **[sourced — Obsidian help]** — hub notes are visibly bigger. Optional arrows show link direction.
- Rendered via WebGL (**Pixi.js**) for performance; community plugins replicating it use d3-force layouts in workers **[sourced — forum/plugin ecosystem]**. Practical takeaway: it looks GPU-smooth, thousands of tiny anti-aliased circles.
- **Labels** render under nodes in small text and **fade in/out with zoom** (the "text fade threshold" setting) **[sourced]** — zoomed out you see an anonymous constellation; zoom in and names appear. Recreate this: tie label opacity to a simulated zoom level.

### 2.2 Force-directed feel (the physics is the aesthetic)
Obsidian exposes four sliders **[sourced]**:
- **Center force** — pulls everything toward the middle ("higher values create a more circular graph")
- **Repel force** — nodes push each other apart
- **Link force** — edge tension "like a rubber band"
- **Link distance** — natural edge length
The signature motion: on load, nodes **explode outward then spring-settle with damped wobble**; dragging one node **elastically drags its neighborhood**. New nodes pop in and the whole graph gently re-jiggles. There's also a built-in **time-lapse animation where nodes appear in chronological order** **[sourced]** — a perfect narrative device: *the company brain growing as documents/automations are added*.
- Implementation: d3-force (`forceManyBody` strength ≈ -80, `forceLink` distance ≈ 40–60, `forceCenter`, alpha decay ~0.02) or a hand-keyframed "settle" in SVG/canvas.

### 2.3 Colors, hover, groups
- Default look: **dark canvas ≈ `#1e1e1e`, muted gray nodes ≈ `#9a9a9a`, faint gray edges at low opacity (~30–40%)** **[approx]**; the app's accent (a violet, ≈ `#7c5cff`–`#8a5cf6` family **[approx]**) highlights the active note.
- **Hover behavior**: hovering a node "highlights that note's connections" **[sourced]** — hovered node + direct neighbors + their edges brighten to full opacity/accent color while **everything else dims** (~15–25% opacity) **[approx]**. This dim-the-rest hover is the most recognizable Obsidian gesture — build it into the animation (a roaming "focus" that lights up one cluster at a time).
- **Color groups**: users assign colors to nodes matching search queries (e.g. tag-based) **[sourced]** — clusters of red/green/yellow/cyan/purple dots. For "Company Brain": color-code clusters as *SOPs*, *Clients*, *Automations*, *Knowledge*, and label them.

---

## 3. OpenClaw (ex-Clawdbot / ex-Moltbot)

### 3.1 What it is
- **Free, open-source autonomous AI agent** by Austrian developer **Peter Steinberger**, which "executes tasks via LLMs, using messaging platforms as its main user interface" **[sourced — Wikipedia]**. It's the tool that exploded in early 2026 (~247k GitHub stars by March 2026).
- **Local-first**: runs on the user's own hardware (the "Mac mini as AI butler" trend); config and history stay on-device. Model-agnostic (Claude, GPT, DeepSeek, etc.).
- **Naming saga** (useful trivia and a legal cautionary tale): Warelay (Nov 24 2025) → CLAWDIS (Dec 3 2025) → **Clawdbot** (Jan 2 2026) → **Moltbot** (Jan 27 2026, after a trademark request from Anthropic over similarity to "Claude") → **OpenClaw** (Jan 30 2026) **[sourced]**. Stewardship moved to the non-profit **OpenClaw Foundation** in Feb 2026 when Steinberger joined OpenAI.

### 3.2 Architecture (what to depict)
- **Gateway**: the central always-on coordination hub/process — the thing that connects everything **[sourced — openclaw.ai]**.
- **Channels**: WhatsApp, Telegram, Discord, Slack, iMessage, Signal — you *text your agent* **[sourced]**.
- **Skills & plugins**: extensible capabilities defined via `SKILL.md` files **[sourced]**; plus browser control, system/shell access, and persistent memory.
- Great diagram concept: phone chat bubble → gateway (terminal window) → fan-out to skills/browser/files → reply bubble.

### 3.3 Branding & aesthetic
- **Lobster mascot "Molty"** — "a space lobster AI with a soul"; 🦞 everywhere; ASCII-art crustacean on the site; community lore ("the lobster way", Moltbook) **[sourced — openclaw.ai]**.
- Site aesthetic: **dark theme with cyan/teal accents, monospace/terminal styling**, hacker-friendly cyberpunk-but-clean vibe **[sourced]**.
- Taglines: **"The AI that *really* does things"**, "Open source · Runs on your machine", "Not enterprise. Not hosted. Infrastructure you control." **[sourced]**
- Install ritual shown proudly as CLI: **`npm i -g openclaw`** then **`openclaw onboard`** **[sourced]**. A terminal window typing these commands is instantly recognizable to the community.

### 3.4 How agencies use it (positioning for ZSTronics)
- Adopted by small businesses and freelancers for **lead generation, prospect research, website auditing, CRM integration** **[sourced — Wikipedia]**.
- Known security concerns (prompt injection, over-broad permissions, a malicious third-party skill found by Cisco; maintainers themselves warn non-CLI users away) **[sourced]** → ZSTronics angle: *"powerful but sharp-edged — we deploy it safely for you"* (sandboxing, permission scoping, skill vetting). This is a genuinely credible service pitch.
- Visual for the site: a dark terminal pane with a generic ASCII claw/crab-like glyph (NOT Molty), `$ openclaw`-style prompt lines, and chat-bubble callouts showing WhatsApp-style commands ("summarize today's leads") with the agent's replies.

---

## 4. Other Credibility Signals

### 4.1 Zapier
- **Vertical, linear step editor**: a Zap = trigger + numbered action steps, rendered as **stacked white cards** connected by a straight vertical line with small `+` buttons between steps **[sourced — comparison articles]**. Each card: app icon in a small rounded square, step number, "Trigger"/"Action" label.
- Brand color: signature **Zapier orange (≈ `#FF4F00`)** **[approx — well-known]**. Don't use their logo (an asterisk-like mark); a generic vertical step-stack instantly reads "Zapier-style" anyway.

### 4.2 Make (Integromat)
- **Big circular modules** (not rectangles!) with app icons inside, connected by curved lines on an open canvas; **routers** branch one line into several; small wrench/filter labels sit ON the connection lines; iterators/aggregators are visual features **[sourced — comparison articles]**. When a scenario runs, animated bubbles with item counts travel along the connections.
- Brand: purple family (≈ `#6d00cc`) **[approx]**. Circles-vs-rectangles is the key distinguisher from n8n — if you show both styles, practitioners see you know both tools.

### 4.3 LangChain / LangGraph
- LangGraph graphs are drawn (via built-in `draw_mermaid()`) as **Mermaid flowcharts**: rounded-rectangle nodes, special **`__start__` / `__end__` ellipse nodes**, **solid arrows for normal edges, dashed arrows for conditional edges** **[sourced — LangChain docs/forum]**. Typical shape: START → agent → (dashed) tools OR END, with a tools→agent loop-back — the classic **agent loop diagram**.
- Aesthetic: minimal black-on-white academic flowchart. A small animated agent-loop (agent node pulsing, dashed conditional edge lighting up, loop back from tools) signals "we build agents, not just zaps".

### 4.4 Terminal / CLI aesthetic (DevOps sections)
- Window chrome: dark rounded-corner panel with **three traffic-light dots** (red/yellow/green) top-left; background ≈ GitHub-dark `#0d1117` or `#1a1b26` (Tokyo Night) **[approx — ubiquitous convention]**.
- Type: monospace (**JetBrains Mono / Fira Code**), 13–14 px; prompt in green/cyan (`➜`, `$`), paths in cyan, output in gray, success lines in green with `✓`, errors in red.
- Motion: **character-by-character typing** (~30–60 ms/char), a **blinking block cursor** (1 s cycle, steps), then instant multi-line output; spinner glyphs (`⠋⠙⠹...` braille spinner) for "installing…" moments. Pair with `npm i`, `docker compose up`, `git push` style commands.

### 4.5 Grafana-style dashboards
- **Dark UI**: page background ≈ `#111217`, panel background ≈ `#181b1f`, thin panel borders, panel titles in small gray caps **[approx — Grafana dark theme]**.
- **Classic palette** (assigns colors by series order — "the most common setup for graphs" **[sourced]**): green `#7EB26D`, yellow `#EAB839`, cyan `#6ED0E0`, orange `#EF843C`, red `#E24D42`, blue `#1F78C1`, purple `#BA43A9` **[approx hexes — long-standing classic palette]**. Also the **green-yellow-red threshold** convention for health/status **[sourced]**.
- Panel types to fake: time-series lines (1.5–2 px strokes with 10–15% opacity area fill under them), a **big-number "stat" panel** (huge green number + tiny sparkline), a gauge, and a table with green/red status cells. Animate: lines drawing left-to-right, numbers counting up.
- This dresses the "we monitor your automations" section — dashboards = operational maturity.

---

## 5. Legal — Build "Inspired-By" Originals, Not Copies

**Overall rule: YES — build original animations in the *style* of these tools; do NOT reproduce logos, mascots, wordmark lockups, or pixel-perfect fake screenshots.**

### Safe (green light)
- **Generic node canvases**: dot grids, rounded-rectangle nodes, bezier connectors, execution pulses, green checkmarks, force-directed graphs, terminals, dashboard layouts. These are **functional UI patterns/ideas**, not protected marks — style and layout conventions of this generic kind are not themselves trademarks, and our animations use invented app icons and invented data.
- **Naming the tools in text**: "We build on n8n, Make, LangGraph and OpenClaw" is classic **nominative fair use** — referring to a product by name to describe your services is allowed, provided you don't imply sponsorship or endorsement **[sourced — INTA/legal commentary]**.
- Original iconography: use invented glyphs (envelope, sheet, sparkle, database) inside nodes — never real app logos (Gmail, Slack, etc. are third-party marks too).

### Risky / not safe (red light)
- **Using the n8n logo** or wordmark in animations or hero art. n8n's logo is a trademark of n8n GmbH; their brand guidelines permit editorial use but **commercial use or implied endorsement requires written permission** **[sourced — n8n brand guidelines coverage]**. Same logic applies to Zapier's, Make's, Obsidian's and Grafana's marks.
- **Recreating OpenClaw's "Molty" lobster mascot** or ASCII art verbatim — the mascot is the project's identity (and note the project itself was forced to rename twice over trademark issues with Anthropic — this space is actively policed). A generic claw/crustacean silhouette of our own design, or just the terminal aesthetic, is fine.
- **Pixel-perfect fake screenshots** presented as the real product (misrepresentation risk + trade-dress risk). Keep animations clearly stylized: our own colors-adjacent palette, our own icons, our own data.
- **Implying partnership**: phrases like "official n8n partner", partner badges, or logo walls formatted like endorsements — unless a partnership actually exists. Courts view logo use (vs. plain text names) as "more than necessary" for nominative fair use **[sourced — Chase Law / Harrigan IP commentary]**.

### Practical policy for the build
1. Animations = original SVG, "in the visual language of", never traced from screenshots.
2. Tool names in plain text (ideally the site's own typography, not the tools' logotypes) in a "Technologies we work with" line, with a footer disclaimer: *"All product names and trademarks are property of their respective owners; use does not imply endorsement."*
3. Shift accent colors a step away from each brand (e.g., don't use `#EA4B71` or `#FF4F00` as the animation's hero color).
4. If a real partner program is joined later (n8n has one with badge assets), use their supplied badges per their rules.

---

## Appendix — Quick SVG animation recipes

**n8n edge pulse**
```css
.edge-active { stroke: #9aa0a8; stroke-width: 2; fill: none;
  stroke-dasharray: 6 6; animation: flow .5s linear infinite; }
@keyframes flow { to { stroke-dashoffset: -12; } }
.edge-done { stroke: #2ea36f; }
```
**n8n bezier** — `M x1 y1 C (x1+d) y1, (x2−d) y2, x2 y2` with `d = max(40, 0.5·|x2−x1|)`.

**Success tick pop** — badge group `transform: scale(0)` → keyframe to `1.15` at 70% → `1.0` at 100%, 250 ms ease-out; circle `#2ea36f`, white 2 px check path.

**Obsidian settle** — d3-force: `charge −80`, `linkDistance 50`, `centerForce 0.05`, `alphaDecay 0.02`; labels `opacity = clamp((zoom − 0.8) · 3)`; hover → neighbors `opacity 1`, rest `0.18` with 200 ms transition.

**Terminal typing** — 40 ms/char, cursor `animation: blink 1s steps(1) infinite`, output lines appear in one frame after a 300 ms "enter" pause.

**Grafana line draw** — `stroke-dasharray: pathLength; stroke-dashoffset: pathLength → 0` over 1.2 s ease-out, area fill fades in after.

---

## Key sources
- n8n docs (editor UI course, node UI design): docs.n8n.io · n8n-design-system colors/typography via DeepWiki (deepwiki.com/n8n-io/n8n-design-system) · n8n canvas architecture via DeepWiki (deepwiki.com/n8n-io/n8n) · n8n brand guidelines: n8n.io/brandguidelines · n8n community threads on execution animation (community.n8n.io)
- Obsidian Help — Graph view (obsidian.md/help/plugins/graph; DeepWiki obsidian-help 4.5) · Obsidian forum (graph groups/colors)
- OpenClaw: en.wikipedia.org/wiki/OpenClaw · openclaw.ai · hyperight.com rebrand coverage · alternativeto.net (Clawdbot→Moltbot) · clawfarm.org naming history · IBM Think coverage
- Comparisons: contabo.com, doit.software, automationatlas.io (n8n vs Make vs Zapier editors)
- LangGraph: docs.langchain.com graph API · forum.langchain.com (mermaid conditional edges)
- Grafana: grafana.com docs (color schemes, classic palette), community.grafana.com
- Trademark/nominative fair use: inta.org fact sheet · chaselawmb.com · harriganip.com · nolo.com
