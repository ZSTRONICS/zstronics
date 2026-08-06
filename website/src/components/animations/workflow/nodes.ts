/**
 * Layout data for the n8n-style workflow animation (the signature hero demo).
 * Pure deterministic data — no React, no randomness, hand-laid coordinates.
 * Visual law: research/tool-aesthetics.md §1 — dot grid, half-pill trigger,
 * ~96px rx-8 nodes (tool-authentic radius exception), labels BELOW nodes,
 * bezier connectors `M x1,y1 C x1+d,y1 x2-d,y2 x2,y2` with d = max(40, 0.5·|Δ|),
 * "+" stubs on trailing outputs, one muted-amber sticky note.
 */

export type GlyphKind = "bolt" | "spark" | "branch" | "db" | "doc" | "chat";
export type Flow = "h" | "v";
export type Pt = [number, number];

export interface WfNode {
  id: string;
  kind: "trigger" | "step";
  /** top-left corner */
  x: number;
  y: number;
  label: string;
  sub?: string;
  glyph: GlyphKind;
  inPort?: Pt;
  outPorts: Pt[];
}

export interface WfEdge {
  /** bezier path in n8n's control-point language */
  d: string;
  /** index (in nodes[]) of the node this edge feeds — brightens + ticks on arrival */
  to: number;
  /** optional item-count pill riding this edge */
  pill?: { x: number; y: number; label: string };
}

export interface WfStub {
  /** short trailing line from an unconnected output */
  d: string;
  /** "+" button center */
  cx: number;
  cy: number;
}

export interface WfSticky {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  text: string;
}

export interface WfLayout {
  viewBox: string;
  flow: Flow;
  nodeSize: number;
  labelDy: number;
  subDy: number;
  labelSize: number;
  subSize: number;
  nodes: WfNode[];
  edges: WfEdge[];
  /** sequential hops of the data dot; edges within one hop run in parallel */
  hops: number[][];
  stubs: WfStub[];
  sticky: WfSticky;
}

/** n8n connector: `M x1,y1 C x1+d,y1 x2-d,y2 x2,y2` · d = max(40, 0.5·|Δ|) */
export function bezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  flow: Flow = "h",
): string {
  if (flow === "h") {
    const d = Math.max(40, 0.5 * Math.abs(x2 - x1));
    return `M ${x1},${y1} C ${x1 + d},${y1} ${x2 - d},${y2} ${x2},${y2}`;
  }
  const d = Math.max(40, 0.5 * Math.abs(y2 - y1));
  return `M ${x1},${y1} C ${x1},${y1 + d} ${x2},${y2 - d} ${x2},${y2}`;
}

/** half-pill trigger silhouette: semicircular left edge, rx-8 right corners */
export function triggerPath(x: number, y: number, s: number): string {
  const R = s / 2;
  const r = 8;
  const run = s - R - r;
  return [
    `M ${x + R},${y}`,
    `h ${run}`,
    `a ${r},${r} 0 0 1 ${r},${r}`,
    `v ${s - 2 * r}`,
    `a ${r},${r} 0 0 1 -${r},${r}`,
    `h -${run}`,
    `a ${R},${R} 0 0 1 0,-${s}`,
    "z",
  ].join(" ");
}

/**
 * Invented monochrome glyphs (never real app icons — legal law §10).
 * Centered on 0,0 inside a ~±17 box, designed at 96px node scale;
 * scale by nodeSize/96 when rendering.
 */
export const GLYPHS: Record<GlyphKind, string> = {
  /** trigger bolt */
  bolt: "M 3,-17 L -8,3 L -1,3 L -3,17 L 8,-3 L 1,-3 Z",
  /** AI four-point spark */
  spark:
    "M 0,-15 C 1.8,-5.5 5.5,-1.8 15,0 C 5.5,1.8 1.8,5.5 0,15 " +
    "C -1.8,5.5 -5.5,1.8 -15,0 C -5.5,-1.8 -1.8,-5.5 0,-15 Z",
  /** if/switch fork */
  branch: "M -15,0 H -3 M -3,0 C 4,0 5,-9 12,-9 H 16 M -3,0 C 4,0 5,9 12,9 H 16",
  /** database cylinder + upsert arrow */
  db:
    "M -11,-11 a 11,4.5 0 1 0 22,0 a 11,4.5 0 1 0 -22,0 " +
    "v 19 a 11,4.5 0 0 0 22,0 v -19 M 0,8 L 0,-1.5 M -3.5,2 L 0,-1.5 L 3.5,2",
  /** document with folded corner + lines */
  doc: "M -9,-15 H 4 L 10,-9 V 15 H -9 Z M 4,-15 V -9 H 10 M -4,-2 H 5 M -4,4 H 5 M -4,10 H 5",
  /** chat bubble with ellipsis dots */
  chat:
    "M -12,-13 H 12 A 5,5 0 0 1 17,-8 V 5 A 5,5 0 0 1 12,10 H -1 L -8,16 V 10 " +
    "H -12 A 5,5 0 0 1 -17,5 V -8 A 5,5 0 0 1 -12,-13 Z " +
    "M -7,-1.5 H -6 M -0.5,-1.5 H 0.5 M 6,-1.5 H 7",
};

/* ─── full layout · 960×420 · trigger + 5 step nodes, one branch ─────────── */

const S = 96;

export const FULL: WfLayout = {
  viewBox: "0 0 960 420",
  flow: "h",
  nodeSize: S,
  labelDy: 20,
  subDy: 34,
  labelSize: 12,
  subSize: 10.5,
  nodes: [
    { id: "trigger", kind: "trigger", x: 48, y: 162, label: "New lead", sub: "Webhook", glyph: "bolt", outPorts: [[144, 210]] },
    { id: "qualify", kind: "step", x: 232, y: 162, label: "Qualify", sub: "Claude", glyph: "spark", inPort: [232, 210], outPorts: [[328, 210]] },
    { id: "branch", kind: "step", x: 416, y: 162, label: "Branch", sub: "score", glyph: "branch", inPort: [416, 210], outPorts: [[512, 192], [512, 228]] },
    { id: "crm", kind: "step", x: 600, y: 62, label: "CRM upsert", glyph: "db", inPort: [600, 110], outPorts: [[696, 110]] },
    { id: "draft", kind: "step", x: 600, y: 262, label: "Draft reply", glyph: "doc", inPort: [600, 310], outPorts: [[696, 310]] },
    { id: "notify", kind: "step", x: 784, y: 262, label: "Notify", sub: "WhatsApp", glyph: "chat", inPort: [784, 310], outPorts: [[880, 310]] },
  ],
  edges: [
    { d: bezier(144, 210, 232, 210), to: 1 },
    { d: bezier(328, 210, 416, 210), to: 2, pill: { x: 372, y: 210, label: "12 items" } },
    { d: bezier(512, 192, 600, 110), to: 3 },
    { d: bezier(512, 228, 600, 310), to: 4 },
    { d: bezier(696, 310, 784, 310), to: 5 },
  ],
  hops: [[0], [1], [2, 3], [4]],
  stubs: [
    { d: "M 696,110 h 30", cx: 735, cy: 110 },
    { d: "M 880,310 h 30", cx: 919, cy: 310 },
  ],
  sticky: { x: 46, y: 54, w: 168, h: 58, rotate: -1.5, text: "runs every 5 min" },
};

/* ─── compact layout · 380×520 vertical · 5 nodes (mobile hero) ──────────── */

const SC = 76;

export const COMPACT: WfLayout = {
  viewBox: "0 0 380 520",
  flow: "v",
  nodeSize: SC,
  labelDy: 16,
  subDy: 28,
  labelSize: 11,
  subSize: 10,
  nodes: [
    { id: "trigger", kind: "trigger", x: 152, y: 14, label: "New lead", sub: "Webhook", glyph: "bolt", outPorts: [[190, 90]] },
    { id: "qualify", kind: "step", x: 152, y: 146, label: "Qualify", sub: "Claude", glyph: "spark", inPort: [190, 146], outPorts: [[190, 222]] },
    { id: "branch", kind: "step", x: 152, y: 278, label: "Branch", sub: "score", glyph: "branch", inPort: [190, 278], outPorts: [[172, 354], [208, 354]] },
    { id: "crm", kind: "step", x: 54, y: 404, label: "CRM upsert", glyph: "db", inPort: [92, 404], outPorts: [[130, 442]] },
    { id: "notify", kind: "step", x: 250, y: 404, label: "Notify", sub: "WhatsApp", glyph: "chat", inPort: [288, 404], outPorts: [[326, 442]] },
  ],
  edges: [
    { d: bezier(190, 90, 190, 146, "v"), to: 1 },
    { d: bezier(190, 222, 190, 278, "v"), to: 2, pill: { x: 190, y: 266, label: "12 items" } },
    { d: bezier(172, 354, 92, 404, "v"), to: 3 },
    { d: bezier(208, 354, 288, 404, "v"), to: 4 },
  ],
  hops: [[0], [1], [2, 3]],
  stubs: [
    { d: "M 130,442 h 24", cx: 163, cy: 442 },
    { d: "M 326,442 h 24", cx: 359, cy: 442 },
  ],
  sticky: { x: 12, y: 12, w: 118, h: 46, rotate: -1.5, text: "runs every 5 min" },
};
