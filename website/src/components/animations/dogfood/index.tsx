"use client";

/**
 * Dogfooding pipeline diagram — SYNTHESIS §4 row 12.
 * Renders on /contact and /audit confirmation: the REAL lead pipeline behind
 * the form. This form → self-hosted n8n webhook → fan-out to Google Sheets /
 * Email (Resend) / WhatsApp alert, plus a dotted fallback edge straight to
 * Email ("fallback — never lose a lead"). One accent data dot travels the
 * edges via MotionPath, edges gain green marching-ants after first traversal,
 * ok ticks pop on each destination. Calm, small, loops with 2s repeatDelay.
 * Reduced motion / no-JS: completed state (ticks green, ants static).
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimFrame } from "@/components/animations/shared";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, easeGsap } from "@/components/motion/tokens";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

/* ─── layout (all coordinates deterministic, no ids needed) ──────────────── */

interface Pt {
  x: number;
  y: number;
}

interface Layout {
  vb: string;
  /** half node size */
  half: number;
  rx: number;
  tickR: number;
  form: Pt;
  hook: Pt;
  dests: { key: string; label: string; pos: Pt }[];
  formLabel: string;
  hookLabel: string;
  fallback: { d: string; label: string; lx: number; ly: number };
  fontLabel: number;
  fontSmall: number;
  badge: { w: number; h: number; font: number };
  glyphScale: number;
  ports: boolean;
}

const LAYOUTS: Record<"full" | "compact", Layout> = {
  full: {
    vb: "0 0 640 280", // 16:7
    half: 24,
    rx: 8, // tool-authentic n8n node radius (allowed inside canvases)
    tickR: 7,
    form: { x: 76, y: 140 },
    hook: { x: 300, y: 140 },
    dests: [
      { key: "sheets", label: "Google Sheets", pos: { x: 540, y: 56 } },
      { key: "email", label: "Email (Resend)", pos: { x: 540, y: 140 } },
      { key: "whatsapp", label: "WhatsApp alert", pos: { x: 540, y: 224 } },
    ],
    formLabel: "This form",
    hookLabel: "n8n webhook",
    fallback: {
      d: "M 76 166 C 76 210 380 200 516 152",
      label: "fallback — never lose a lead",
      lx: 280,
      ly: 214,
    },
    fontLabel: 11,
    fontSmall: 9.5,
    badge: { w: 66, h: 15, font: 8.5 },
    glyphScale: 1,
    ports: true,
  },
  compact: {
    vb: "0 0 480 260",
    half: 22,
    rx: 8,
    tickR: 6.5,
    form: { x: 56, y: 130 },
    hook: { x: 222, y: 130 },
    dests: [
      { key: "sheets", label: "Sheets", pos: { x: 408, y: 52 } },
      { key: "email", label: "Email", pos: { x: 408, y: 130 } },
      { key: "whatsapp", label: "WhatsApp", pos: { x: 408, y: 208 } },
    ],
    formLabel: "This form",
    hookLabel: "n8n webhook",
    fallback: {
      d: "M 56 154 C 56 192 300 185 386 142",
      label: "fallback",
      lx: 200,
      ly: 202,
    },
    fontLabel: 12,
    fontSmall: 10,
    badge: { w: 64, h: 15, font: 9 },
    glyphScale: 0.85,
    ports: false,
  },
};

/** n8n-style bezier: M x1,y1 C x1+d,y1 x2−d,y2 x2,y2 · d = max(40, 0.5·|x2−x1|) */
function bez(x1: number, y1: number, x2: number, y2: number): string {
  const d = Math.max(40, 0.5 * Math.abs(x2 - x1));
  return `M ${x1} ${y1} C ${x1 + d} ${y1} ${x2 - d} ${y2} ${x2} ${y2}`;
}

/** trigger node: half-pill (rounded left cap, sharp-ish right) — n8n convention */
function halfPill(cx: number, cy: number, half: number, r: number): string {
  const x0 = cx - half;
  const x1 = cx + half;
  const y0 = cy - half;
  const y1 = cy + half;
  return [
    `M ${x0 + half} ${y0}`,
    `L ${x1 - r} ${y0}`,
    `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
    `L ${x1} ${y1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
    `L ${x0 + half} ${y1}`,
    `A ${half} ${half} 0 0 1 ${x0 + half} ${y0}`,
    "Z",
  ].join(" ");
}

/* ─── invented glyphs (1.5px stroke, never real logos) ───────────────────── */

const GLYPH_STROKE = {
  stroke: "var(--color-ink-muted)",
  strokeWidth: 1.5,
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function FormGlyph() {
  return (
    <g {...GLYPH_STROKE}>
      <path d="M -7 -8 H 7" />
      <path d="M -7 -2.5 H 3" />
      <rect x={-7} y={3.5} width={11} height={6} rx={1.2} />
    </g>
  );
}

function HookGlyph() {
  return (
    <g {...GLYPH_STROKE}>
      <circle cx={-6.5} cy={0} r={2.4} fill="var(--color-ink-muted)" stroke="none" />
      <path d="M -4 0 H 0 M 0 0 C 3.5 0 3.5 -6 7 -6 M 0 0 C 3.5 0 3.5 6 7 6 M 0 0 H 7" />
      <circle cx={7} cy={-6} r={1.5} fill="var(--color-ink-muted)" stroke="none" />
      <circle cx={7} cy={0} r={1.5} fill="var(--color-ink-muted)" stroke="none" />
      <circle cx={7} cy={6} r={1.5} fill="var(--color-ink-muted)" stroke="none" />
    </g>
  );
}

function SheetGlyph() {
  return (
    <g {...GLYPH_STROKE}>
      <rect x={-8} y={-9.5} width={16} height={19} rx={1.5} />
      <path d="M -8 -3 H 8 M -8 3.5 H 8 M -1.5 -3 V 9.5" />
    </g>
  );
}

function MailGlyph() {
  return (
    <g {...GLYPH_STROKE}>
      <rect x={-9} y={-6.5} width={18} height={13} rx={1.5} />
      <path d="M -9 -4.5 L 0 2.5 L 9 -4.5" />
    </g>
  );
}

function ChatAlertGlyph() {
  return (
    <g {...GLYPH_STROKE}>
      <path d="M -6 -8 H 6 A 3 3 0 0 1 9 -5 V 0 A 3 3 0 0 1 6 3 H -2 L -6 7.5 L -6 3 A 3 3 0 0 1 -9 0 V -5 A 3 3 0 0 1 -6 -8 Z" />
      <path d="M 0 -5.5 V -1.5" />
      <circle cx={0} cy={1} r={0.6} fill="var(--color-ink-muted)" stroke="none" />
    </g>
  );
}

const DEST_GLYPHS: Record<string, () => React.JSX.Element> = {
  sheets: SheetGlyph,
  email: MailGlyph,
  whatsapp: ChatAlertGlyph,
};

/* ─── component ──────────────────────────────────────────────────────────── */

export interface DogfoodPipelineProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function DogfoodPipeline({
  className,
  variant = "full",
}: DogfoodPipelineProps) {
  const L = LAYOUTS[variant];
  const reduced = useReducedMotionSafe();
  const [rootRef, active] = useIsActive<HTMLDivElement>(0.35);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const marchRef = useRef<gsap.core.Tween | null>(null);

  /* edge paths: 0 form→hook · 1/2/3 hook→dest (top/mid/bottom) */
  const edgeDs = [
    bez(L.form.x + L.half, L.form.y, L.hook.x - L.half, L.hook.y),
    ...L.dests.map((d) => bez(L.hook.x + L.half, L.hook.y, d.pos.x - L.half, d.pos.y)),
  ];

  useGSAP(
    () => {
      if (reduced) return;
      const root = rootRef.current;
      if (!root) return;
      const one = <T extends Element>(s: string) => root.querySelector<T>(s);

      const dot = one<SVGGElement>("[data-dot]");
      const formBody = one<SVGPathElement>('[data-node="form"]');
      const hookBody = one<SVGRectElement>('[data-node="hook"]');
      const edges = [0, 1, 2, 3].map((i) => one<SVGPathElement>(`[data-edge="${i}"]`));
      const ants = [0, 1, 2, 3].map((i) => one<SVGPathElement>(`[data-ants="${i}"]`));
      const ticks = [0, 1, 2].map((i) => one<SVGGElement>(`[data-tick="${i}"]`));
      const tickPaths = [0, 1, 2].map((i) =>
        one<SVGPathElement>(`[data-tickpath="${i}"]`),
      );
      if (
        !dot ||
        !formBody ||
        !hookBody ||
        edges.some((e) => !e) ||
        ants.some((a) => !a) ||
        ticks.some((t) => !t) ||
        tickPaths.some((p) => !p)
      )
        return;

      const tl = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 2,
        defaults: { ease: easeGsap.inOut },
      });

      /* t=0 · reset to "not yet run" (SSR markup ships the completed state) */
      tl.set(ticks, { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" }, 0)
        .set(tickPaths, { strokeDashoffset: 1 }, 0)
        .set(ants, { autoAlpha: 0 }, 0)
        .set(dot, { autoAlpha: 0 }, 0);

      /* step 1 · submit: trigger node pulses */
      tl.to(
        formBody,
        { scale: 1.05, transformOrigin: "50% 50%", duration: 0.15, ease: easeGsap.out },
        0.05,
      ).to(formBody, { scale: 1, duration: 0.25 }, 0.2);

      /* step 2 · payload dot travels form → webhook */
      tl.to(dot, { autoAlpha: 1, duration: 0.15, ease: "none" }, 0.2).to(
        dot,
        {
          motionPath: { path: edges[0]!, align: edges[0]!, alignOrigin: [0.5, 0.5] },
          duration: DUR.demo,
          ease: easeGsap.inOut,
        },
        0.2,
      );

      /* step 3 · webhook receives (t=0.8): node pulse, edge 0 gets ants,
         dot is absorbed (re-emerges at the output port for the fan-out) */
      tl.to(
        hookBody,
        { scale: 1.05, transformOrigin: "50% 50%", duration: 0.12, ease: easeGsap.out },
        0.8,
      )
        .to(hookBody, { scale: 1, duration: 0.2 }, 0.92)
        .to(ants[0], { autoAlpha: 1, duration: 0.25, ease: "none" }, 0.8)
        .to(dot, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0.82);

      /* steps 4–6 · sequential fan-out: Sheets → Email → WhatsApp.
         Each leg: dot re-emerges at webhook, travels the edge (~0.6s),
         edge gains marching ants, ok tick pops (scale 0→~1.15→1) + check draws. */
      const LEG = 0.85;
      [1, 2, 3].forEach((e, i) => {
        const t0 = 0.95 + i * LEG;
        const t1 = t0 + DUR.demo;
        tl.to(dot, { autoAlpha: 1, duration: 0.12, ease: "none" }, t0)
          .to(
            dot,
            {
              motionPath: { path: edges[e]!, align: edges[e]!, alignOrigin: [0.5, 0.5] },
              duration: DUR.demo,
              ease: easeGsap.inOut,
            },
            t0,
          )
          .to(ants[e], { autoAlpha: 1, duration: 0.25, ease: "none" }, t1)
          .to(
            ticks[i],
            { scale: 1, autoAlpha: 1, duration: 0.25, ease: "back.out(2.8)" },
            t1,
          )
          .to(
            tickPaths[i],
            { strokeDashoffset: 0, duration: 0.18, ease: easeGsap.out },
            t1 + 0.08,
          )
          .to(dot, { autoAlpha: 0, duration: 0.12, ease: "none" }, t1 + 0.03);
      });

      /* settle before the 2s repeatDelay */
      tl.to({}, { duration: 0.5 });

      /* marching ants dash flow — separate infinite tween, gated with the tl */
      const march = gsap.to(ants, {
        strokeDashoffset: -12,
        duration: 0.5,
        ease: "none",
        repeat: -1,
        paused: true,
      });

      tlRef.current = tl;
      marchRef.current = march;
      return () => {
        tlRef.current = null;
        marchRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [reduced, variant], revertOnUpdate: true },
  );

  /* IO + document.hidden gating (useIsActive covers both) */
  useEffect(() => {
    const tl = tlRef.current;
    const march = marchRef.current;
    if (!tl || !march) return;
    if (active) {
      tl.play();
      march.play();
    } else {
      tl.pause();
      march.pause();
    }
  }, [active, reduced, variant]);

  const labelY = (p: Pt) => p.y + L.half + 14;
  const badgeX = L.hook.x - L.badge.w / 2;
  const badgeY = L.hook.y - L.half - 28;

  return (
    <AnimFrame
      label="Diagram of the lead pipeline behind this form: it posts to our self-hosted n8n webhook, which fans out to Google Sheets, email via Resend, and a WhatsApp alert to the team. A dotted fallback path emails us directly if n8n is unreachable, so a lead is never lost. Median delivery 1.9 seconds."
      title="pipeline · lead-intake.json"
      className={className}
    >
      <div ref={rootRef} className="rm-stop">
        <div className="graph-grid">
          <svg viewBox={L.vb} className="block h-auto w-full" fill="none">
            {/* ── edges (base) ── */}
            {edgeDs.map((d, i) => (
              <path
                key={`e${i}`}
                data-edge={i}
                d={d}
                stroke="var(--color-ink-subtle)"
                strokeOpacity={0.5}
                strokeWidth={2}
              />
            ))}
            {/* ── marching-ants overlays (visible = edge has carried data) ── */}
            {edgeDs.map((d, i) => (
              <path
                key={`a${i}`}
                data-ants={i}
                d={d}
                stroke="var(--color-ok)"
                strokeOpacity={0.85}
                strokeWidth={2}
                strokeDasharray="6 6"
              />
            ))}

            {/* ── fallback edge: form ⇢ Email, bypassing n8n ── */}
            <path
              d={L.fallback.d}
              stroke="var(--color-ink-subtle)"
              strokeOpacity={0.55}
              strokeWidth={1.5}
              strokeDasharray="2 6"
              strokeLinecap="round"
            />
            <text
              x={L.fallback.lx}
              y={L.fallback.ly}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={L.fontSmall}
              fill="var(--color-ink-subtle)"
            >
              {L.fallback.label}
            </text>

            {/* ── trigger node: This form (half-pill, n8n trigger shape) ── */}
            <path
              data-node="form"
              d={halfPill(L.form.x, L.form.y, L.half, L.rx)}
              fill="var(--color-raised)"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
            />
            <g transform={`translate(${L.form.x} ${L.form.y}) scale(${L.glyphScale})`}>
              <FormGlyph />
            </g>
            <text
              x={L.form.x}
              y={labelY(L.form)}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={L.fontLabel}
              fill="var(--color-ink-muted)"
            >
              {L.formLabel}
            </text>

            {/* ── center node: n8n webhook + self-hosted badge ── */}
            <rect
              data-node="hook"
              x={L.hook.x - L.half}
              y={L.hook.y - L.half}
              width={L.half * 2}
              height={L.half * 2}
              rx={L.rx}
              fill="var(--color-raised)"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
            />
            <g transform={`translate(${L.hook.x} ${L.hook.y}) scale(${L.glyphScale})`}>
              <HookGlyph />
            </g>
            <text
              x={L.hook.x}
              y={labelY(L.hook)}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={L.fontLabel}
              fill="var(--color-ink-muted)"
            >
              {L.hookLabel}
            </text>
            <rect
              x={badgeX}
              y={badgeY}
              width={L.badge.w}
              height={L.badge.h}
              rx={L.badge.h / 2}
              fill="var(--color-panel)"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
            />
            <text
              x={L.hook.x}
              y={badgeY + L.badge.h / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="var(--font-mono)"
              fontSize={L.badge.font}
              letterSpacing="0.05em"
              fill="var(--color-ink-muted)"
            >
              self-hosted
            </text>

            {/* ── destination nodes ── */}
            {L.dests.map((d, i) => {
              const Glyph = DEST_GLYPHS[d.key]!;
              return (
                <g key={d.key}>
                  <rect
                    x={d.pos.x - L.half}
                    y={d.pos.y - L.half}
                    width={L.half * 2}
                    height={L.half * 2}
                    rx={L.rx}
                    fill="var(--color-raised)"
                    stroke="var(--color-line-strong)"
                    strokeWidth={1}
                  />
                  <g
                    transform={`translate(${d.pos.x} ${d.pos.y}) scale(${L.glyphScale})`}
                  >
                    <Glyph />
                  </g>
                  <text
                    x={d.pos.x}
                    y={labelY(d.pos)}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize={L.fontLabel}
                    fill="var(--color-ink-muted)"
                  >
                    {d.label}
                  </text>
                  {/* ok tick badge, top-right corner (SSR = completed/popped) */}
                  <g
                    data-tick={i}
                    transform={`translate(${d.pos.x + L.half - 2} ${d.pos.y - L.half + 2})`}
                  >
                    <circle r={L.tickR} fill="var(--color-ok)" />
                    <path
                      data-tickpath={i}
                      d="M -3 0.2 L -0.8 2.6 L 3.2 -2.4"
                      stroke="var(--color-ink)"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      strokeDasharray="1"
                      strokeDashoffset={0}
                    />
                  </g>
                </g>
              );
            })}

            {/* ── ports (full only) ── */}
            {L.ports && (
              <g fill="var(--color-ink-subtle)">
                <circle cx={L.form.x + L.half} cy={L.form.y} r={2.5} />
                <circle cx={L.hook.x - L.half} cy={L.hook.y} r={2} fillOpacity={0.8} />
                <circle cx={L.hook.x + L.half} cy={L.hook.y} r={2.5} />
                {L.dests.map((d) => (
                  <circle
                    key={d.key}
                    cx={d.pos.x - L.half}
                    cy={d.pos.y}
                    r={2}
                    fillOpacity={0.8}
                  />
                ))}
              </g>
            )}

            {/* ── traveling data dot (accent pulse; hidden in completed state) ── */}
            <g data-dot opacity={0}>
              <circle r={8} fill="var(--color-accent)" fillOpacity={0.22} />
              <circle r={4} fill="var(--color-accent)" />
              <circle r={1.6} fill="var(--color-ink)" />
            </g>
          </svg>
        </div>

        {/* mono caption row */}
        <div className="hairline-t flex items-center gap-2 px-4 py-2">
          <span className="size-1.5 rounded-full bg-ok" aria-hidden />
          <span className="mono-label text-ink-subtle">median delivery</span>
          <span className="tnum font-mono text-xs text-ink-muted">1.9s</span>
        </div>
      </div>
    </AnimFrame>
  );
}
