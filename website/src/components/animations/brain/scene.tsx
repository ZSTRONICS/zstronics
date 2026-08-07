"use client";

/**
 * Company Brain — Obsidian-style knowledge graph on Canvas 2D.
 *
 * Hand-rolled d3-force pattern (no d3 dependency): manyBody −80, link
 * distance 50, weak centering + cluster anchors, collide, alphaTarget 0.02
 * perpetual gentle drift. ~120 pooled nodes (compact: 60), radius by degree
 * (2–7px), faint ink edges, 4 color clusters (SOPs / Clients / Automations /
 * Knowledge). A roaming focus cycles every ~4s: one neighborhood brightens
 * while the rest dims to 18% alpha. Every ~2s a node spawns from one of the
 * labeled sources (Docs / Slack / Email), gets reeled in by a drawing edge,
 * and lands with a highlight ripple that propagates one hop.
 *
 * Loaded via next/dynamic ssr:false from ./index.tsx. All per-frame state
 * lives in refs; the rAF loop only runs while the canvasArbiter slot is held
 * (visible + foreground, ≤1 canvas site-wide). DPR capped at 2, delta-time
 * clamped, physics on a fixed-step accumulator. Deterministic via seeded(i).
 */

import { useEffect, useRef } from "react";
import { seeded, useCanvasSlot } from "@/components/animations/shared";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

/* ─── scene vocabulary ───────────────────────────────────────────────────── */

export const CLUSTERS = [
  { key: "sops", label: "SOPs", cssVar: "--color-brand", dot: "bg-brand", ax: 0.36, ay: 0.34 },
  { key: "clients", label: "Clients", cssVar: "--color-brand", dot: "bg-brand", ax: 0.66, ay: 0.32 },
  { key: "automations", label: "Automations", cssVar: "--color-muted", dot: "bg-ground-alt", ax: 0.64, ay: 0.68 },
  { key: "knowledge", label: "Knowledge", cssVar: "--color-ink-soft", dot: "bg-muted", ax: 0.36, ay: 0.7 },
] as const;

export const SOURCES = [
  { label: "Docs", fx: 0.07, fy: 0.2 },
  { label: "Slack", fx: 0.07, fy: 0.8 },
  { label: "Email", fx: 0.93, fy: 0.22 },
] as const;

/* ─── physics + choreography constants ───────────────────────────────────── */

const STEP = 1 / 60; // fixed physics timestep (s)
const ALPHA_TARGET = 0.02; // perpetual gentle drift
const ALPHA_DECAY = 0.05; // per-tick blend toward target
const VEL_DECAY = 0.6; // d3 velocityDecay 0.4 → v *= 0.6
const CENTER_PULL = 0.02;
const CLUSTER_PULL = 0.07;
const COLLIDE_PAD = 2.5;
const MAX_SPEED = 24; // px/tick clamp — no teleporting spawns
const SPAWN_EVERY = 2.1; // s — "knowledge being added"
const FOCUS_EVERY = 4.2; // s — roaming focus cadence
const EDGE_DRAW_T = 0.5; // s — link draw-in
const SPAWN_POP_T = 0.35; // s — node pop scale-in
const DIE_T = 0.5; // s — recycled node fade-out
const HILITE_T = 1.4; // s — ripple highlight decay
const EDGE_BASE = 0.14; // faint edge alpha (ink)
const EDGE_FOCUS = 0.5; // focused-neighborhood edge alpha
const DIM = 0.18; // everything outside the focus dims to 18%
const NODE_ALPHA = 0.92;
const MARGIN = 16; // soft world bounds

const BUCKETS = 21; // quantized alpha buckets for batched edge strokes

interface SimNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  cluster: number;
  degree: number;
  r: number; // displayed radius (eased)
  rT: number; // target radius from degree
  alive: boolean;
  dying: number; // >0 → fading out, seconds remaining
  born: number; // sim time
  spawn: number; // 0..1 pop-in progress
  highlight: number; // 0..1 ripple highlight, decays
  focus: number; // eased focus amount
  ft: number; // focus target (0|1)
}

interface SimLink {
  a: number;
  b: number;
  alive: boolean;
  draw: number; // 0..1 draw-in progress (b is the incoming node)
  spark: boolean; // primary spawn link → fires ripple on completion
}

interface Ripple {
  x: number;
  y: number;
  t: number; // 0..1
  cluster: number;
  alive: boolean;
}

interface Sim {
  w: number;
  h: number;
  dpr: number;
  cap: number;
  repel: number;
  linkDist: number;
  nodes: SimNode[];
  links: SimLink[];
  aliveList: number[];
  ripples: Ripple[];
  clusterLUT: string[][]; // [cluster][q] rgba strings, q = alpha*20
  inkLUT: string[]; // [q] rgba strings, q = alpha*40 (0..0.5)
  inkMutedCss: string;
  edgeBuckets: number[][];
  alpha: number;
  time: number;
  acc: number;
  spawnT: number;
  spawnN: number; // deterministic spawn counter
  focusT: number;
  focusN: number; // deterministic focus counter
  focusIdx: number;
  sourcePulse: number[];
  scratch: number[];
}

/* ─── helpers ────────────────────────────────────────────────────────────── */

function backOut(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const u = t - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

/** Resolve a CSS custom property (token) to [r,g,b] for canvas compositing. */
function cssRgb(el: Element, name: string): [number, number, number] {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  if (raw.startsWith("#") && (raw.length === 7 || raw.length === 4)) {
    const h = raw.length === 4 ? `#${raw[1]}${raw[1]}${raw[2]}${raw[2]}${raw[3]}${raw[3]}` : raw;
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }
  const m = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(raw);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return [155, 161, 166]; // reached only if the token sheet failed to load
}

function radiusOf(degree: number): number {
  return Math.min(7, 2 + degree * 1.1);
}

/* ─── simulation setup ───────────────────────────────────────────────────── */

function createSim(variant: "full" | "compact", w: number, h: number, host: Element): Sim {
  const compact = variant === "compact";
  const cap = compact ? 60 : 120;
  const initial = compact ? 46 : 96;

  const inkRgb = cssRgb(host, "--color-ink");
  const clusterRgb = CLUSTERS.map((c) => cssRgb(host, c.cssVar));
  const clusterLUT = clusterRgb.map(([r, g, b]) => {
    const lut: string[] = [];
    for (let q = 0; q <= 20; q++) lut.push(`rgba(${r},${g},${b},${(q / 20).toFixed(3)})`);
    return lut;
  });
  const inkLUT: string[] = [];
  for (let q = 0; q <= 40; q++) {
    inkLUT.push(`rgba(${inkRgb[0]},${inkRgb[1]},${inkRgb[2]},${(q / 80).toFixed(4)})`);
  }
  const [mr, mg, mb] = cssRgb(host, "--color-ink-soft");

  const sim: Sim = {
    w,
    h,
    dpr: 1,
    cap,
    repel: compact ? 60 : 80,
    linkDist: compact ? 40 : 50,
    nodes: [],
    links: [],
    aliveList: [],
    ripples: Array.from({ length: 6 }, () => ({ x: 0, y: 0, t: 0, cluster: 0, alive: false })),
    clusterLUT,
    inkLUT,
    inkMutedCss: `rgba(${mr},${mg},${mb},0.55)`,
    edgeBuckets: Array.from({ length: BUCKETS }, () => []),
    alpha: 1,
    time: 0,
    acc: 0,
    spawnT: SPAWN_EVERY - 1.2,
    spawnN: 0,
    focusT: FOCUS_EVERY - 2,
    focusN: 0,
    focusIdx: -1,
    sourcePulse: [0, 0, 0],
    scratch: [],
  };

  const scale = Math.min(w, h);
  for (let i = 0; i < cap; i++) {
    const cluster = i % 4;
    const c = CLUSTERS[cluster];
    const ang = seeded(i * 2 + 1) * Math.PI * 2;
    const dist = (0.04 + seeded(i * 2 + 7) * 0.24) * scale;
    sim.nodes.push({
      x: c.ax * w + Math.cos(ang) * dist,
      y: c.ay * h + Math.sin(ang) * dist,
      vx: 0,
      vy: 0,
      cluster,
      degree: 0,
      r: 2,
      rT: 2,
      alive: i < initial,
      dying: 0,
      born: -1,
      spawn: 1,
      highlight: 0,
      focus: 0,
      ft: 0,
    });
  }

  // deterministic initial links: hub-biased attachment within each cluster
  for (let i = 4; i < initial; i++) {
    const cluster = i % 4;
    // earlier same-cluster indices are exactly cluster, cluster+4, cluster+8…
    const prevCount = Math.floor((i - cluster) / 4);
    if (prevCount <= 0) continue;
    const pick = Math.floor(Math.pow(seeded(i * 5 + 3), 2.2) * prevCount);
    sim.links.push({ a: cluster + pick * 4, b: i, alive: true, draw: 1, spark: false });
    if (seeded(i * 7 + 13) > 0.68 && prevCount > 1) {
      const pick2 = Math.floor(seeded(i * 11 + 29) * prevCount);
      const a2 = cluster + pick2 * 4;
      if (a2 !== cluster + pick * 4) {
        sim.links.push({ a: a2, b: i, alive: true, draw: 1, spark: false });
      }
    }
    // occasional cross-cluster bridge to a neighboring cluster hub
    if (i % 9 === 4) {
      sim.links.push({ a: (cluster + 1) % 4, b: i, alive: true, draw: 1, spark: false });
    }
  }

  rebuildAlive(sim);
  recomputeDegrees(sim);
  for (const n of sim.nodes) n.r = n.rT; // no radius ease-in on first paint

  // pre-settle so the first painted frame is a calm constellation
  for (let t = 0; t < 220; t++) tick(sim);

  pickFocus(sim);
  for (const n of sim.nodes) n.focus = n.ft; // focus fully applied on first paint

  return sim;
}

function rebuildAlive(sim: Sim): void {
  sim.aliveList.length = 0;
  for (let i = 0; i < sim.nodes.length; i++) {
    if (sim.nodes[i].alive) sim.aliveList.push(i);
  }
}

function recomputeDegrees(sim: Sim): void {
  for (const n of sim.nodes) n.degree = 0;
  for (const l of sim.links) {
    if (!l.alive) continue;
    sim.nodes[l.a].degree++;
    sim.nodes[l.b].degree++;
  }
  for (const n of sim.nodes) n.rT = radiusOf(n.degree);
}

/* ─── physics tick (fixed step, d3-force pattern) ────────────────────────── */

function tick(sim: Sim): void {
  const { nodes, aliveList, w, h } = sim;
  sim.alpha += (ALPHA_TARGET - sim.alpha) * ALPHA_DECAY;
  const alpha = sim.alpha;

  // manyBody repulsion, O(n²) — trivial at ≤120 nodes
  for (let ii = 0; ii < aliveList.length; ii++) {
    const i = aliveList[ii];
    const a = nodes[i];
    for (let jj = ii + 1; jj < aliveList.length; jj++) {
      const j = aliveList[jj];
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d2 = Math.max(dx * dx + dy * dy, 25);
      const f = (sim.repel * alpha) / d2;
      a.vx -= dx * f;
      a.vy -= dy * f;
      b.vx += dx * f;
      b.vy += dy * f;
    }
  }

  // link springs (draw progress ramps the spring in as the edge draws)
  for (const l of sim.links) {
    if (!l.alive) continue;
    const a = nodes[l.a];
    const b = nodes[l.b];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const strength = 1 / Math.max(1, Math.min(a.degree, b.degree));
    const k = ((d - sim.linkDist) / d) * alpha * strength * l.draw;
    const bias = a.degree / Math.max(1, a.degree + b.degree); // lighter node moves more
    b.vx -= dx * k * bias;
    b.vy -= dy * k * bias;
    a.vx += dx * k * (1 - bias);
    a.vy += dy * k * (1 - bias);
  }

  // centering + cluster anchors + soft bounds
  const cx = w / 2;
  const cy = h / 2;
  for (const i of aliveList) {
    const n = nodes[i];
    const c = CLUSTERS[n.cluster];
    n.vx += (cx - n.x) * CENTER_PULL * alpha + (c.ax * w - n.x) * CLUSTER_PULL * alpha;
    n.vy += (cy - n.y) * CENTER_PULL * alpha + (c.ay * h - n.y) * CLUSTER_PULL * alpha;
    if (n.x < MARGIN) n.vx += (MARGIN - n.x) * 0.04;
    if (n.x > w - MARGIN) n.vx += (w - MARGIN - n.x) * 0.04;
    if (n.y < MARGIN) n.vy += (MARGIN - n.y) * 0.04;
    if (n.y > h - MARGIN) n.vy += (h - MARGIN - n.y) * 0.04;
  }

  // collide (one position-based pass)
  for (let ii = 0; ii < aliveList.length; ii++) {
    const a = nodes[aliveList[ii]];
    for (let jj = ii + 1; jj < aliveList.length; jj++) {
      const b = nodes[aliveList[jj]];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const rr = a.r + b.r + COLLIDE_PAD;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr || d2 === 0) continue;
      const d = Math.sqrt(d2);
      const push = ((rr - d) / d) * 0.5;
      a.x -= dx * push;
      a.y -= dy * push;
      b.x += dx * push;
      b.y += dy * push;
    }
  }

  // integrate with velocity decay + speed clamp
  for (const i of aliveList) {
    const n = nodes[i];
    n.vx *= VEL_DECAY;
    n.vy *= VEL_DECAY;
    const sp = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
    if (sp > MAX_SPEED) {
      n.vx = (n.vx / sp) * MAX_SPEED;
      n.vy = (n.vy / sp) * MAX_SPEED;
    }
    n.x += n.vx;
    n.y += n.vy;
  }
}

/* ─── choreography: spawn + roaming focus ────────────────────────────────── */

function spawnNode(sim: Sim): void {
  sim.spawnN++;
  const n = sim.spawnN;
  const sourceIdx = n % SOURCES.length;
  const cluster = Math.floor(seeded(n * 17 + 2) * 4) % 4;

  // candidates: settled, living nodes of the target cluster
  const cand = sim.scratch;
  cand.length = 0;
  for (const i of sim.aliveList) {
    const node = sim.nodes[i];
    if (node.cluster === cluster && node.dying === 0 && node.spawn >= 1) cand.push(i);
  }
  if (cand.length === 0) return;

  // recycle: keep headroom by fading the oldest settled, unfocused node
  if (sim.aliveList.length >= sim.cap - 3) {
    let oldest = -1;
    let oldestBorn = Infinity;
    for (const i of sim.aliveList) {
      const node = sim.nodes[i];
      if (node.dying > 0 || node.spawn < 1 || node.ft === 1) continue;
      if (node.born < oldestBorn) {
        oldestBorn = node.born;
        oldest = i;
      }
    }
    if (oldest >= 0) sim.nodes[oldest].dying = DIE_T;
  }

  // free pool slot
  let slot = -1;
  for (let i = 0; i < sim.nodes.length; i++) {
    if (!sim.nodes[i].alive) {
      slot = i;
      break;
    }
  }
  if (slot === -1) return; // pool saturated this beat — skip, headroom frees soon

  const src = SOURCES[sourceIdx];
  const sx = src.fx * sim.w + (seeded(n * 23 + 5) - 0.5) * 8;
  const sy = src.fy * sim.h + (seeded(n * 23 + 9) - 0.5) * 8;

  const primary = cand[Math.floor(Math.pow(seeded(n * 29 + 7), 1.6) * cand.length)];
  const target = sim.nodes[primary];

  const node = sim.nodes[slot];
  node.x = sx;
  node.y = sy;
  node.vx = (target.x - sx) * 0.045;
  node.vy = (target.y - sy) * 0.045;
  node.cluster = cluster;
  node.alive = true;
  node.dying = 0;
  node.born = sim.time;
  node.spawn = 0;
  node.highlight = 1;
  node.focus = 0;
  node.ft = 0;
  node.r = 2;

  sim.links.push({ a: primary, b: slot, alive: true, draw: 0, spark: true });
  if (seeded(n * 37 + 3) > 0.55 && cand.length > 1) {
    const second = cand[Math.floor(seeded(n * 41 + 19) * cand.length)];
    if (second !== primary) sim.links.push({ a: second, b: slot, alive: true, draw: 0, spark: false });
  }

  rebuildAlive(sim);
  recomputeDegrees(sim);
  sim.sourcePulse[sourceIdx] = 1;
  sim.alpha = Math.max(sim.alpha, 0.35); // re-jiggle: the graph absorbs the new fact
}

function killNode(sim: Sim, idx: number): void {
  const node = sim.nodes[idx];
  node.alive = false;
  node.dying = 0;
  node.highlight = 0;
  for (const l of sim.links) {
    if (l.alive && (l.a === idx || l.b === idx)) l.alive = false;
  }
  // compact the link pool so it never grows unbounded
  sim.links = sim.links.filter((l) => l.alive);
  rebuildAlive(sim);
  recomputeDegrees(sim);
  if (sim.focusIdx === idx) pickFocus(sim);
}

function pickFocus(sim: Sim): void {
  sim.focusN++;
  const cand = sim.scratch;
  cand.length = 0;
  for (const i of sim.aliveList) {
    const n = sim.nodes[i];
    if (n.degree >= 2 && n.dying === 0 && n.spawn >= 1 && i !== sim.focusIdx) cand.push(i);
  }
  if (cand.length === 0) return;
  sim.focusIdx = cand[Math.floor(seeded(sim.focusN * 31 + 9) * cand.length)];
  for (const n of sim.nodes) n.ft = 0;
  const f = sim.nodes[sim.focusIdx];
  f.ft = 1;
  for (const l of sim.links) {
    if (!l.alive || l.draw < 0.9) continue;
    if (l.a === sim.focusIdx) sim.nodes[l.b].ft = 1;
    if (l.b === sim.focusIdx) sim.nodes[l.a].ft = 1;
  }
}

function fireRipple(sim: Sim, x: number, y: number, cluster: number): void {
  let slot = sim.ripples.find((r) => !r.alive);
  if (!slot) slot = sim.ripples[0];
  slot.x = x;
  slot.y = y;
  slot.t = 0;
  slot.cluster = cluster;
  slot.alive = true;
}

/* ─── per-frame step (timers + fixed-step physics) ───────────────────────── */

function stepSim(sim: Sim, dt: number): void {
  sim.time += dt;

  // spawn cadence
  sim.spawnT += dt;
  if (sim.spawnT >= SPAWN_EVERY) {
    sim.spawnT = 0;
    spawnNode(sim);
  }

  // roaming focus cadence
  sim.focusT += dt;
  if (sim.focusT >= FOCUS_EVERY) {
    sim.focusT = 0;
    pickFocus(sim);
  }

  // link draw-in + ripple trigger on completion
  for (const l of sim.links) {
    if (!l.alive || l.draw >= 1) continue;
    l.draw = Math.min(1, l.draw + dt / EDGE_DRAW_T);
    if (l.draw >= 1 && l.spark) {
      l.spark = false;
      const nb = sim.nodes[l.b];
      const na = sim.nodes[l.a];
      fireRipple(sim, nb.x, nb.y, nb.cluster);
      nb.highlight = 1;
      na.highlight = Math.max(na.highlight, 0.8);
      // one-hop propagation through the landing node's neighborhood
      for (const l2 of sim.links) {
        if (!l2.alive) continue;
        if (l2.a === l.a) sim.nodes[l2.b].highlight = Math.max(sim.nodes[l2.b].highlight, 0.45);
        if (l2.b === l.a) sim.nodes[l2.a].highlight = Math.max(sim.nodes[l2.a].highlight, 0.45);
      }
    }
  }

  // node-level eased state (kills deferred — killNode rebuilds aliveList)
  let toKill: number[] | null = null;
  for (const i of sim.aliveList) {
    const n = sim.nodes[i];
    if (n.spawn < 1) n.spawn = Math.min(1, n.spawn + dt / SPAWN_POP_T);
    if (n.highlight > 0) n.highlight = Math.max(0, n.highlight - dt / HILITE_T);
    n.focus += (n.ft - n.focus) * Math.min(1, dt * 6); // ~200ms neighborhood transition
    n.r += (n.rT - n.r) * Math.min(1, dt * 5);
    if (n.dying > 0) {
      n.dying -= dt;
      if (n.dying <= 0) (toKill ??= []).push(i);
    }
  }
  if (toKill) for (const i of toKill) killNode(sim, i);

  // ripples + source pulses
  for (const r of sim.ripples) {
    if (!r.alive) continue;
    r.t += dt / 0.7;
    if (r.t >= 1) r.alive = false;
  }
  for (let s = 0; s < sim.sourcePulse.length; s++) {
    if (sim.sourcePulse[s] > 0) sim.sourcePulse[s] = Math.max(0, sim.sourcePulse[s] - dt / 0.7);
  }

  // fixed-step physics, max 3 ticks per frame
  sim.acc += dt;
  let ticks = 0;
  while (sim.acc >= STEP && ticks < 3) {
    tick(sim);
    sim.acc -= STEP;
    ticks++;
  }
  if (ticks === 3) sim.acc = 0;
}

/* ─── draw ───────────────────────────────────────────────────────────────── */

function fadeOf(n: SimNode): number {
  return n.dying > 0 ? n.dying / DIE_T : 1;
}

function draw(sim: Sim, ctx: CanvasRenderingContext2D): void {
  const { nodes, w, h, dpr } = sim;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // edges — batched into quantized-alpha buckets (one beginPath per bucket)
  for (const b of sim.edgeBuckets) b.length = 0;
  for (let li = 0; li < sim.links.length; li++) {
    const l = sim.links[li];
    if (!l.alive || l.draw < 1) continue;
    const a = nodes[l.a];
    const b = nodes[l.b];
    const fe = Math.max(Math.min(a.focus, b.focus), Math.min(a.highlight, b.highlight));
    const dimF = DIM + (1 - DIM) * fe;
    const alpha = (EDGE_BASE * dimF + (EDGE_FOCUS - EDGE_BASE) * fe) * fadeOf(a) * fadeOf(b);
    const q = Math.max(0, Math.min(BUCKETS - 1, Math.round(alpha * 40)));
    if (q > 0) sim.edgeBuckets[q].push(li);
  }
  ctx.lineWidth = 1;
  for (let q = 1; q < BUCKETS; q++) {
    const bucket = sim.edgeBuckets[q];
    if (bucket.length === 0) continue;
    ctx.strokeStyle = sim.inkLUT[q * 2];
    ctx.beginPath();
    for (const li of bucket) {
      const l = sim.links[li];
      ctx.moveTo(nodes[l.a].x, nodes[l.a].y);
      ctx.lineTo(nodes[l.b].x, nodes[l.b].y);
    }
    ctx.stroke();
  }

  // in-flight edges: draw from the existing node toward the incoming one
  for (const l of sim.links) {
    if (!l.alive || l.draw >= 1) continue;
    const a = nodes[l.a];
    const b = nodes[l.b];
    const t = 1 - (1 - l.draw) * (1 - l.draw); // ease-out
    ctx.strokeStyle = sim.clusterLUT[b.cluster][12]; // 0.6 alpha
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
    ctx.stroke();
  }

  // ripples — expanding stroke ring, cluster-colored
  for (const r of sim.ripples) {
    if (!r.alive) continue;
    const q = Math.round((1 - r.t) * 0.5 * 20);
    if (q <= 0) continue;
    ctx.strokeStyle = sim.clusterLUT[r.cluster][q];
    ctx.beginPath();
    ctx.arc(r.x, r.y, 6 + r.t * 46, 0, Math.PI * 2);
    ctx.stroke();
  }

  // nodes — dim to 18% outside the focus neighborhood, highlight overrides
  for (const i of sim.aliveList) {
    const n = nodes[i];
    const f = Math.max(n.focus, n.highlight);
    const alpha = NODE_ALPHA * (DIM + (1 - DIM) * f) * fadeOf(n);
    const q = Math.max(1, Math.min(20, Math.round(alpha * 20)));
    const rr = n.r * (n.spawn < 1 ? backOut(n.spawn) : 1);
    if (rr <= 0.2) continue;
    // pre-quantized soft halo while highlighted (opacity-only "glow")
    if (n.highlight > 0.04) {
      const hq = Math.round(n.highlight * 0.18 * 20);
      if (hq > 0) {
        ctx.fillStyle = sim.clusterLUT[n.cluster][hq];
        ctx.beginPath();
        ctx.arc(n.x, n.y, rr * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = sim.clusterLUT[n.cluster][q];
    ctx.beginPath();
    ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
    ctx.fill();
    // focused hub gets a thin ink ring
    if (i === sim.focusIdx && n.focus > 0.5) {
      ctx.strokeStyle = sim.inkLUT[Math.round((n.focus - 0.5) * 2 * 0.35 * 40) * 2] ?? sim.inkLUT[28];
      ctx.beginPath();
      ctx.arc(n.x, n.y, rr + 3.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // source markers: diamond + pulse ring when emitting
  for (let s = 0; s < SOURCES.length; s++) {
    const src = SOURCES[s];
    const sx = src.fx * w;
    const sy = src.fy * h;
    ctx.strokeStyle = sim.inkMutedCss;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 4);
    ctx.lineTo(sx + 4, sy);
    ctx.lineTo(sx, sy + 4);
    ctx.lineTo(sx - 4, sy);
    ctx.closePath();
    ctx.stroke();
    const p = sim.sourcePulse[s];
    if (p > 0) {
      const q = Math.round(p * 0.5 * 40);
      if (q > 0) {
        ctx.strokeStyle = sim.inkLUT[Math.min(BUCKETS - 1, q) * 2] ?? sim.inkLUT[20];
        ctx.beginPath();
        ctx.arc(sx, sy, 5 + (1 - p) * 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}

/* ─── component ──────────────────────────────────────────────────────────── */

export interface BrainSceneProps {
  variant?: "full" | "compact";
  /** fired after the first frame is painted — lets the wrapper swap out the static fallback */
  onReady?: () => void;
}

export default function BrainScene({ variant = "full", onReady }: BrainSceneProps) {
  const [slotRef, running] = useCanvasSlot<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<Sim | null>(null);
  const reduced = useReducedMotionSafe();
  const readyRef = useRef<(() => void) | undefined>(undefined);
  useEffect(() => {
    readyRef.current = onReady;
  }, [onReady]);

  // init sim + canvas sizing (deterministic — seeded, no Math.random)
  useEffect(() => {
    const host = slotRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = host.getBoundingClientRect();
    const w = rect.width || 640;
    const h = rect.height || 400;
    const sim = createSim(variant, w, h, host);
    sim.dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * sim.dpr);
    canvas.height = Math.round(h * sim.dpr);
    simRef.current = sim;
    draw(sim, ctx); // settled first frame before the fallback swaps out
    readyRef.current?.();

    const ro = new ResizeObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      const nw = e.contentRect.width;
      const nh = e.contentRect.height;
      if (nw < 10 || nh < 10 || (nw === sim.w && nh === sim.h)) return;
      const fx = nw / sim.w;
      const fy = nh / sim.h;
      for (const n of sim.nodes) {
        n.x *= fx;
        n.y *= fy;
      }
      sim.w = nw;
      sim.h = nh;
      sim.dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(nw * sim.dpr);
      canvas.height = Math.round(nh * sim.dpr);
      draw(sim, ctx); // keep a valid frame while paused
    });
    ro.observe(host);
    return () => {
      ro.disconnect();
      simRef.current = null;
    };
  }, [variant, slotRef]);

  // rAF loop — only while the arbiter slot is held (visible + foreground)
  useEffect(() => {
    if (!running || reduced) return;
    const canvas = canvasRef.current;
    const sim = simRef.current;
    if (!canvas || !sim) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let last = -1;
    const frame = (now: number) => {
      const dt = last < 0 ? STEP : Math.min(0.05, (now - last) / 1000); // delta clamped
      last = now;
      stepSim(sim, dt);
      draw(sim, ctx);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, reduced]);

  const labelCls = "pointer-events-none absolute font-sans text-[10px] uppercase tracking-[0.08em] text-ink-soft";

  return (
    <div ref={slotRef} aria-hidden className="absolute inset-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* source labels sit beside the canvas diamond markers (same fractions) */}
      {SOURCES.map((s) => (
        <span
          key={s.label}
          className={labelCls}
          style={
            s.fx > 0.5
              ? { right: `calc(${((1 - s.fx) * 100).toFixed(1)}% + 10px)`, top: `${(s.fy * 100).toFixed(1)}%`, transform: "translateY(-50%)" }
              : { left: `calc(${(s.fx * 100).toFixed(1)}% + 10px)`, top: `${(s.fy * 100).toFixed(1)}%`, transform: "translateY(-50%)" }
          }
        >
          {s.label}
        </span>
      ))}
      {/* cluster legend */}
      <div className="pointer-events-none absolute right-3 bottom-2.5 flex flex-col gap-1">
        {CLUSTERS.map((c) => (
          <span
            key={c.key}
            className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.08em] text-ink-soft"
          >
            <span className={`size-1.5 rounded-full ${c.dot}`} />
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
