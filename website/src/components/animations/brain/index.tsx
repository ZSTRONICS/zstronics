"use client";

/**
 * Company Brain knowledge graph — client wrapper.
 *
 * The live Canvas 2D force simulation (./scene.tsx) loads via next/dynamic
 * ssr:false. Until it has painted its first frame — and permanently for
 * prefers-reduced-motion — a deterministic static SVG of a settled 24-node
 * graph (with cluster legend and source markers) is shown, so the panel is
 * never blank and the reduced-motion state is the completed constellation.
 *
 * NOTE: no static import from ./scene.tsx here (it would defeat the code
 * split), so the small anchor/source constants are mirrored locally.
 */

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import type { BrainSceneProps } from "./scene";

const Scene = dynamic<BrainSceneProps>(() => import("./scene"), {
  ssr: false,
  loading: () => null, // the StaticBrain layer below stays visible while loading
});

/* ─── shared scene vocabulary (mirrored from scene.tsx — keep in sync) ───── */

const CLUSTERS = [
  { key: "sops", label: "SOPs", fill: "var(--color-accent)", ax: 0.36, ay: 0.34 },
  { key: "clients", label: "Clients", fill: "var(--color-ok)", ax: 0.66, ay: 0.32 },
  { key: "automations", label: "Automations", fill: "var(--color-warn)", ax: 0.64, ay: 0.68 },
  { key: "knowledge", label: "Knowledge", fill: "var(--color-ink-muted)", ax: 0.36, ay: 0.7 },
] as const;

const SOURCES = [
  { label: "Docs", fx: 0.07, fy: 0.2 },
  { label: "Slack", fx: 0.07, fy: 0.8 },
  { label: "Email", fx: 0.93, fy: 0.22 },
] as const;

/* ─── deterministic settled 24-node layout (module scope — SSR-stable) ───── */

interface StaticNode {
  x: number;
  y: number;
  r: number;
  c: number;
}

interface StaticLayout {
  w: number;
  h: number;
  nodes: StaticNode[];
  links: [number, number][];
}

function buildStatic(w: number, h: number): StaticLayout {
  const nodes: StaticNode[] = [];
  const links: [number, number][] = [];
  const scale = Math.min(w, h);

  // 4 clusters × 6 nodes; node 0 of each cluster is the hub
  for (let ci = 0; ci < 4; ci++) {
    const anchor = CLUSTERS[ci];
    const bi = ci * 6;
    nodes.push({
      x: anchor.ax * w + (seeded(bi * 3 + 1) - 0.5) * 12,
      y: anchor.ay * h + (seeded(bi * 3 + 2) - 0.5) * 12,
      r: 0,
      c: ci,
    });
    for (let k = 1; k <= 5; k++) {
      const i = bi + k;
      const ang = seeded(i * 3 + 1) * Math.PI * 2;
      const dist = (0.09 + seeded(i * 3 + 2) * 0.1) * scale;
      nodes.push({
        x: nodes[bi].x + Math.cos(ang) * dist,
        y: nodes[bi].y + Math.sin(ang) * dist,
        r: 0,
        c: ci,
      });
      links.push([bi, i]);
      // occasional satellite-to-satellite tie for organic degree variance
      if (seeded(i * 5 + 3) > 0.55) {
        const k2 = (k % 5) + 1;
        if (k2 !== k) links.push([i, bi + k2]);
      }
    }
  }
  // cross-cluster bridges between hubs
  links.push([0, 6], [6, 12], [12, 18], [18, 0]);

  // radius by degree (2–7px), matching the live sim's rule
  const degree = new Array<number>(nodes.length).fill(0);
  for (const [a, b] of links) {
    degree[a]++;
    degree[b]++;
  }
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].r = Math.min(7, 2 + degree[i] * 0.9);
    // keep everything inside the frame
    nodes[i].x = Math.min(w - 14, Math.max(14, nodes[i].x));
    nodes[i].y = Math.min(h - 14, Math.max(14, nodes[i].y));
  }
  return { w, h, nodes, links };
}

const STATIC_FULL = buildStatic(640, 400);
const STATIC_COMPACT = buildStatic(360, 300);

function StaticBrain({ variant, hidden }: { variant: "full" | "compact"; hidden: boolean }) {
  const L = variant === "compact" ? STATIC_COMPACT : STATIC_FULL;
  const fs = variant === "compact" ? 9 : 10;
  const legendX = L.w - (variant === "compact" ? 104 : 116);
  const legendY = L.h - 58;
  return (
    <svg
      viewBox={`0 0 ${L.w} ${L.h}`}
      className={`block h-auto w-full transition-opacity duration-300 ${hidden ? "opacity-0" : "opacity-100"}`}
      aria-hidden
    >
      {/* settled edges */}
      <g stroke="var(--color-ink)" strokeOpacity={0.14} strokeWidth={1}>
        {L.links.map(([a, b], i) => (
          <line
            key={i}
            x1={L.nodes[a].x.toFixed(1)}
            y1={L.nodes[a].y.toFixed(1)}
            x2={L.nodes[b].x.toFixed(1)}
            y2={L.nodes[b].y.toFixed(1)}
          />
        ))}
      </g>
      {/* nodes, radius by degree, cluster-colored */}
      {L.nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x.toFixed(1)}
          cy={n.y.toFixed(1)}
          r={n.r.toFixed(1)}
          fill={CLUSTERS[n.c].fill}
          fillOpacity={0.92}
        />
      ))}
      {/* source markers + labels */}
      {SOURCES.map((s) => {
        const x = s.fx * L.w;
        const y = s.fy * L.h;
        const right = s.fx > 0.5;
        return (
          <g key={s.label}>
            <path
              d={`M ${x} ${y - 4} L ${x + 4} ${y} L ${x} ${y + 4} L ${x - 4} ${y} Z`}
              fill="none"
              stroke="var(--color-ink-muted)"
              strokeOpacity={0.55}
              strokeWidth={1}
            />
            <text
              x={right ? x - 10 : x + 10}
              y={y + fs / 3}
              textAnchor={right ? "end" : "start"}
              fill="var(--color-ink-muted)"
              fontFamily="var(--font-mono)"
              fontSize={fs}
              letterSpacing="0.08em"
            >
              {s.label.toUpperCase()}
            </text>
          </g>
        );
      })}
      {/* cluster legend */}
      {CLUSTERS.map((c, i) => (
        <g key={c.key}>
          <circle cx={legendX} cy={legendY + i * 14 - 3} r={2.5} fill={c.fill} />
          <text
            x={legendX + 9}
            y={legendY + i * 14}
            fill="var(--color-ink-muted)"
            fontFamily="var(--font-mono)"
            fontSize={fs}
            letterSpacing="0.08em"
          >
            {c.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ─── public component ───────────────────────────────────────────────────── */

export interface BrainAnimationProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function BrainAnimation({ className = "", variant = "full" }: BrainAnimationProps) {
  const reduced = useReducedMotionSafe();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  // SSR snapshot is reduced=true → first paint is always the static settled SVG
  const showStatic = reduced || !ready;

  return (
    <AnimFrame
      label="Knowledge graph of a company brain: notes stream in from Docs, Slack and Email and link into four color-coded clusters — SOPs, clients, automations and knowledge — while a roaming focus highlights one neighborhood at a time."
      title="company-brain · graph"
      className={className}
    >
      <div className="relative">
        <StaticBrain variant={variant} hidden={!showStatic} />
        {!reduced && <Scene variant={variant} onReady={onReady} />}
      </div>
    </AnimFrame>
  );
}
