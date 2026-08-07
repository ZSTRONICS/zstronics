"use client";

/**
 * Grafana-flavored monitoring dashboard (SYNTHESIS §4 row 11).
 *
 * Three panels on a #111217 page: (1) time-series chart — two classic-palette
 * series (#7EB26D / #EAB839) draw left→right via pathLength/dashoffset, area
 * fills fade in after; (2) big-stat panel counting to 99.97%; (3) 4×2 status
 * cell grid settling green with a recurring amber "auto-retried" blip.
 *
 * Engine: GSAP master timeline (intro plays once on useInViewOnce, then an
 * infinite loop slides the chart window one 5-minute bucket per beat —
 * series data is periodic so the slide wraps seamlessly). Pauses offscreen /
 * background tab via useIsActive. Reduced motion: fully drawn charts, final
 * numbers, all-green grid (the JSX default state).
 *
 * #111217 / #181b1f and the classic palette greens/yellows are tool-authentic
 * per research/tool-aesthetics.md §4.5 (approved exceptions); everything else
 * uses design-system CSS vars.
 */

import { useEffect, useId, useMemo, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { easeGsap } from "@/components/motion/tokens";
import { useInViewOnce, useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

gsap.registerPlugin(useGSAP);

/* Grafana dark theme + classic palette — tool-authentic, allowed hexes */
const GRAFANA_BG = "#111217";
const GRAFANA_PANEL = "#181b1f";
const SERIES_GREEN = "#7EB26D";
const SERIES_YELLOW = "#EAB839";

const STAT_FINAL = "99.97%";
const CELL_IDS = ["crm", "mail", "etl", "inv", "rag", "sms", "sync", "bkp"] as const;
const BLIP_INDEX = 5; // "sms" auto-retries

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Layout {
  vbW: number;
  vbH: number;
  chart: Box & { titleX: number; titleY: number };
  plot: Box;
  /** data points per visible window (series repeats with this period) */
  P: number;
  yTicks: number[];
  xTicks: string[];
  stat: Box & {
    titleX: number;
    titleY: number;
    numX: number;
    numY: number;
    numSize: number;
    labX: number;
    labY: number;
  };
  spark: Box | null;
  health: Box & {
    titleX: number;
    titleY: number;
    gx: number;
    gy: number;
    cw: number;
    ch: number;
    gapX: number;
    gapY: number;
    capX: number;
    capY: number;
  };
  incident: { x: number; y: number } | null;
  fs: { title: number; axis: number; cell: number; label: number; cap: number };
}

const Y_MAX = 300;

function makeLayout(variant: "full" | "compact"): Layout {
  if (variant === "compact") {
    return {
      vbW: 360,
      vbH: 300,
      chart: { x: 10, y: 10, w: 340, h: 150, titleX: 20, titleY: 27 },
      plot: { x: 42, y: 40, w: 296, h: 82 },
      P: 14,
      yTicks: [0, 150, 300],
      xTicks: ["-10m", "-5m", "now"],
      stat: {
        x: 10,
        y: 168,
        w: 162,
        h: 122,
        titleX: 20,
        titleY: 185,
        numX: 20,
        numY: 232,
        numSize: 26,
        labX: 20,
        labY: 250,
      },
      spark: null,
      health: {
        x: 180,
        y: 168,
        w: 170,
        h: 122,
        titleX: 190,
        titleY: 185,
        gx: 190,
        gy: 194,
        cw: 33,
        ch: 22,
        gapX: 4,
        gapY: 6,
        capX: 190,
        capY: 268,
      },
      incident: null,
      fs: { title: 8, axis: 7, cell: 7.5, label: 7.5, cap: 7.5 },
    };
  }
  return {
    vbW: 640,
    vbH: 360,
    chart: { x: 12, y: 12, w: 392, h: 336, titleX: 24, titleY: 31 },
    plot: { x: 48, y: 48, w: 344, h: 248 },
    P: 22,
    yTicks: [0, 100, 200, 300],
    xTicks: ["-20m", "-15m", "-10m", "-5m", "now"],
    stat: {
      x: 416,
      y: 12,
      w: 212,
      h: 140,
      titleX: 428,
      titleY: 31,
      numX: 428,
      numY: 92,
      numSize: 34,
      labX: 428,
      labY: 110,
    },
    spark: { x: 428, y: 118, w: 188, h: 14 },
    health: {
      x: 416,
      y: 160,
      w: 212,
      h: 188,
      titleX: 428,
      titleY: 179,
      gx: 428,
      gy: 194,
      cw: 42,
      ch: 30,
      gapX: 6,
      gapY: 8,
      capX: 428,
      capY: 286,
    },
    incident: { x: 428, y: 334 },
    fs: { title: 9, axis: 8, cell: 8, label: 8, cap: 8 },
  };
}

/** Deterministic series value 0..1, periodic in P steps (seamless slide wrap). */
function seriesValue(i: number, P: number, kind: 0 | 1): number {
  const j = i % P;
  const ph = (j / P) * Math.PI * 2;
  const n1 = seeded(j * 7 + kind * 131) - 0.5;
  const n2 = seeded(j * 13 + 5 + kind * 57) - 0.5;
  const v =
    kind === 0
      ? 0.42 + 0.17 * Math.sin(ph * 2 + 0.7) + 0.2 * n1 + 0.1 * n2
      : 0.18 + 0.09 * Math.sin(ph * 3 + 2.1) + 0.12 * n1;
  return Math.min(0.92, Math.max(0.05, v));
}

/** Line + area path over TWO window widths (translate wraps at −plot.w). */
function buildSeries(L: Layout, kind: 0 | 1): { line: string; area: string } {
  const { plot, P } = L;
  const step = plot.w / P;
  const bottom = plot.y + plot.h;
  const n = 2 * P;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = plot.x + i * step;
    const y = bottom - seriesValue(i, P, kind) * plot.h;
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const line = `M${pts.join(" L")}`;
  const area = `${line} L${(plot.x + n * step).toFixed(1)} ${bottom} L${plot.x} ${bottom} Z`;
  return { line, area };
}

function buildSpark(spark: Box): string {
  const n = 12;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = spark.x + (i / n) * spark.w;
    const v = 0.35 + 0.5 * seeded(i * 11 + 271);
    const y = spark.y + spark.h * (1 - v);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

export interface GrafanaMonitorProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function GrafanaMonitor({
  className,
  variant = "full",
}: GrafanaMonitorProps) {
  const reduced = useReducedMotionSafe();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const slideRef = useRef<SVGGElement | null>(null);
  const statRef = useRef<SVGTextElement | null>(null);
  const masterRef = useRef<gsap.core.Timeline | null>(null);
  const activeNow = useRef(false);

  const [viewRef, started] = useInViewOnce<HTMLDivElement>();
  const [activeRef, active] = useIsActive<HTMLDivElement>();
  const setRoot = (el: HTMLDivElement | null) => {
    rootRef.current = el;
    viewRef.current = el;
    activeRef.current = el;
  };

  const rawId = useId();
  const clipId = useMemo(
    () => `gf-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [rawId],
  );

  const L = useMemo(() => makeLayout(variant), [variant]);
  const serA = useMemo(() => buildSeries(L, 0), [L]);
  const serB = useMemo(() => buildSeries(L, 1), [L]);
  const sparkD = useMemo(() => (L.spark ? buildSpark(L.spark) : null), [L]);

  /* ── choreography ─────────────────────────────────────────────────────── */
  useGSAP(
    () => {
      if (reduced) {
        // completed static state is the JSX default; just pin the number
        if (statRef.current) statRef.current.textContent = STAT_FINAL;
        return;
      }

      /* initial hidden states (layout effect — set before paint) */
      gsap.set(".gf-panel-g", { opacity: 0, y: 8 });
      gsap.set(".gf-axes", { opacity: 0 });
      gsap.set(".gf-line", { strokeDashoffset: 1 });
      gsap.set(".gf-area", { opacity: 0 });
      gsap.set(".gf-cell", { opacity: 0, scale: 0.75, transformOrigin: "50% 50%" });
      if (sparkD) gsap.set(".gf-spark", { strokeDashoffset: 1 });
      if (statRef.current) statRef.current.textContent = "0.00%";

      if (!started) return;

      /* amber blip → "auto-retried" caption → recover pop (shared beat) */
      const addBlip = (tl: gsap.core.Timeline, at: number) => {
        tl.to(".gf-blip", { opacity: 1, duration: 0.2, ease: easeGsap.out }, at);
        tl.to(".gf-cap", { opacity: 1, duration: 0.25, ease: easeGsap.out }, at + 0.1);
        tl.to(".gf-blip", { opacity: 0, duration: 0.3, ease: easeGsap.inOut }, at + 1.3);
        tl.to(".gf-cell-blip", { scale: 1.12, duration: 0.15, ease: easeGsap.out }, at + 1.3);
        tl.to(".gf-cell-blip", { scale: 1, duration: 0.2, ease: easeGsap.inOut }, at + 1.45);
        tl.to(".gf-cap", { opacity: 0, duration: 0.3, ease: easeGsap.inOut }, at + 1.8);
      };

      const master = gsap.timeline({ paused: true });
      masterRef.current = master;

      /* intro — plays once */
      const intro = gsap.timeline({ defaults: { ease: easeGsap.out } });
      intro.to(".gf-panel-g", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0);
      intro.to(".gf-axes", { opacity: 1, duration: 0.4 }, 0.35);
      // draw to 0.45 = the full visible window (path spans two windows, clipped)
      intro.to(".gf-line-a", { strokeDashoffset: 0.45, duration: 1.2, ease: "power2.out" }, 0.6);
      intro.to(".gf-line-b", { strokeDashoffset: 0.45, duration: 1.2, ease: "power2.out" }, 0.75);
      const stat = { v: 0 };
      intro.to(
        stat,
        {
          v: 99.97,
          duration: 1.4,
          ease: "power3.out",
          onUpdate: () => {
            if (statRef.current) statRef.current.textContent = `${stat.v.toFixed(2)}%`;
          },
        },
        0.8,
      );
      if (sparkD) {
        intro.to(".gf-spark", { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }, 1.0);
      }
      intro.to(
        ".gf-cell",
        { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)", stagger: 0.06 },
        1.2,
      );
      intro.to(".gf-area", { opacity: 1, duration: 0.5 }, 1.8);
      // finish hidden half of the paths (offscreen — no visual change)
      intro.set(".gf-line", { strokeDashoffset: 0 }, 2.3);
      addBlip(intro, 2.6);
      master.add(intro);

      /* loop — window slides one 5-minute bucket per beat; every 4th beat
         the health grid replays the amber auto-retry story */
      const plotW = L.plot.w;
      const stepW = plotW / L.P;
      const slide = { x: 0 };
      const applySlide = () => {
        const el = slideRef.current;
        if (el) el.setAttribute("transform", `translate(${(slide.x % plotW).toFixed(2)} 0)`);
      };
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.8, repeatRefresh: true });
      for (let k = 0; k < 4; k++) {
        loop.to(
          slide,
          { x: `-=${stepW}`, duration: 0.6, ease: easeGsap.inOut, onUpdate: applySlide },
          k * 2.4,
        );
      }
      addBlip(loop, 8.1);
      master.add(loop, "+=0.2");

      master.paused(!activeNow.current);

      return () => {
        masterRef.current = null;
        if (statRef.current) statRef.current.textContent = STAT_FINAL;
      };
    },
    { scope: rootRef, dependencies: [reduced, started, variant], revertOnUpdate: true },
  );

  /* IO + document.hidden pause/resume (useIsActive covers both) */
  useEffect(() => {
    activeNow.current = active;
    const m = masterRef.current;
    if (!m) return;
    if (active) m.resume();
    else m.pause();
  }, [active]);

  /* ── scene ────────────────────────────────────────────────────────────── */
  const { chart, plot, stat, health, fs } = L;
  const plotBottom = plot.y + plot.h;

  return (
    <AnimFrame
      label="Monitoring dashboard: a time-series chart of workflow executions per five minutes, a stat panel showing a 99.97 percent workflow success rate, and an eight-cell workflow health grid where one cell briefly turns amber, auto-retries, and recovers to green."
      title="monitoring · ops-overview"
      tone="screen"
      className={className}
    >
      <div ref={setRoot} className="w-full">
        <svg
          viewBox={`0 0 ${L.vbW} ${L.vbH}`}
          className="block h-auto w-full"
          style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
        >
          <defs>
            <clipPath id={clipId}>
              <rect x={plot.x} y={plot.y - 4} width={plot.w} height={plot.h + 8} />
            </clipPath>
          </defs>

          {/* dashboard page */}
          <rect x={0} y={0} width={L.vbW} height={L.vbH} fill={GRAFANA_BG} />

          {/* ── panel 1 · time series ─────────────────────────────────── */}
          <g className="gf-panel-g">
            <rect
              x={chart.x}
              y={chart.y}
              width={chart.w}
              height={chart.h}
              rx={2}
              fill={GRAFANA_PANEL}
              stroke="var(--color-line)"
            />
            <text
              x={chart.titleX}
              y={chart.titleY}
              fontSize={fs.title}
              letterSpacing="0.06em"
              fill="var(--color-ink-muted)"
            >
              executions / 5m
            </text>

            <g className="gf-axes">
              {L.yTicks.map((t) => {
                const ty = plotBottom - (t / Y_MAX) * plot.h;
                return (
                  <g key={t}>
                    <line
                      x1={plot.x}
                      x2={plot.x + plot.w}
                      y1={ty}
                      y2={ty}
                      stroke="var(--color-line)"
                      strokeWidth={1}
                      shapeRendering="crispEdges"
                    />
                    <text
                      x={plot.x - 6}
                      y={ty + fs.axis * 0.35}
                      textAnchor="end"
                      fontSize={fs.axis}
                      fill="var(--color-ink-subtle)"
                    >
                      {t}
                    </text>
                  </g>
                );
              })}
              {L.xTicks.map((lab, i) => {
                const f = i / (L.xTicks.length - 1);
                return (
                  <text
                    key={lab}
                    x={plot.x + f * plot.w}
                    y={plotBottom + fs.axis + 10}
                    textAnchor={f === 1 ? "end" : "middle"}
                    fontSize={fs.axis}
                    fill="var(--color-ink-subtle)"
                  >
                    {lab}
                  </text>
                );
              })}
            </g>

            <g clipPath={`url(#${clipId})`}>
              <g ref={slideRef}>
                <path className="gf-area" d={serA.area} fill={SERIES_GREEN} fillOpacity={0.12} />
                <path className="gf-area" d={serB.area} fill={SERIES_YELLOW} fillOpacity={0.1} />
                <path
                  className="gf-line gf-line-a"
                  d={serA.line}
                  fill="none"
                  stroke={SERIES_GREEN}
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
                <path
                  className="gf-line gf-line-b"
                  d={serB.line}
                  fill="none"
                  stroke={SERIES_YELLOW}
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              </g>
            </g>
          </g>

          {/* ── panel 2 · big stat ────────────────────────────────────── */}
          <g className="gf-panel-g">
            <rect
              x={stat.x}
              y={stat.y}
              width={stat.w}
              height={stat.h}
              rx={2}
              fill={GRAFANA_PANEL}
              stroke="var(--color-line)"
            />
            <text
              x={stat.titleX}
              y={stat.titleY}
              fontSize={fs.title}
              letterSpacing="0.06em"
              fill="var(--color-ink-muted)"
            >
              success rate 30d
            </text>
            <text
              ref={statRef}
              className="tnum"
              x={stat.numX}
              y={stat.numY}
              fontSize={stat.numSize}
              fontWeight={500}
              fill={SERIES_GREEN}
            >
              {STAT_FINAL}
            </text>
            <text
              x={stat.labX}
              y={stat.labY}
              fontSize={fs.label}
              letterSpacing="0.04em"
              fill="var(--color-ink-muted)"
            >
              workflow success rate
            </text>
            {sparkD && (
              <path
                className="gf-spark"
                d={sparkD}
                fill="none"
                stroke={SERIES_GREEN}
                strokeWidth={1.25}
                strokeLinejoin="round"
                opacity={0.55}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="0"
              />
            )}
          </g>

          {/* ── panel 3 · workflow health ─────────────────────────────── */}
          <g className="gf-panel-g">
            <rect
              x={health.x}
              y={health.y}
              width={health.w}
              height={health.h}
              rx={2}
              fill={GRAFANA_PANEL}
              stroke="var(--color-line)"
            />
            <text
              x={health.titleX}
              y={health.titleY}
              fontSize={fs.title}
              letterSpacing="0.06em"
              fill="var(--color-ink-muted)"
            >
              workflow health
            </text>

            {CELL_IDS.map((id, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const cx = health.gx + col * (health.cw + health.gapX);
              const cy = health.gy + row * (health.ch + health.gapY);
              return (
                <g key={id} className={`gf-cell${i === BLIP_INDEX ? " gf-cell-blip" : ""}`}>
                  <rect x={cx} y={cy} width={health.cw} height={health.ch} rx={2} fill={SERIES_GREEN} />
                  {i === BLIP_INDEX && (
                    <rect
                      className="gf-blip"
                      x={cx}
                      y={cy}
                      width={health.cw}
                      height={health.ch}
                      rx={2}
                      fill={SERIES_YELLOW}
                      opacity={0}
                    />
                  )}
                  <text
                    x={cx + health.cw / 2}
                    y={cy + health.ch / 2 + fs.cell * 0.36}
                    textAnchor="middle"
                    fontSize={fs.cell}
                    fill={GRAFANA_BG}
                  >
                    {id}
                  </text>
                </g>
              );
            })}

            <text
              className="gf-cap"
              x={health.capX}
              y={health.capY}
              fontSize={fs.cap}
              letterSpacing="0.04em"
              fill={SERIES_YELLOW}
              opacity={0}
            >
              auto-retried · sms
            </text>

            {L.incident && (
              <text
                x={L.incident.x}
                y={L.incident.y}
                fontSize={fs.label}
                letterSpacing="0.04em"
                fill="var(--color-ink-subtle)"
              >
                open alerts · 0
              </text>
            )}
          </g>
        </svg>
      </div>
    </AnimFrame>
  );
}
