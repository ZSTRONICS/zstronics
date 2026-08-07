"use client";

/**
 * DevOps deploy pipeline — SYNTHESIS §4 row 5.
 *
 * Top: inline SVG stage rail commit → build → test → deploy → prod.
 * Each stage = rounded-square node + stroke-dashoffset progress ring;
 * connectors fill left-to-right (scaleX, origin left); artifact dot travels
 * stage-to-stage (MotionPath); ok-colored DrawSVG tick per completed stage;
 * "v2.4.1 live" mono badge pops at prod.
 * Bottom: DOM terminal panel — log lines fade in line-by-line, synced.
 * Every 3rd loop the test stage fails red, auto-retries, goes green.
 *
 * Reduced motion / SSR first paint = completed static state (all ticks green,
 * connectors filled, badge live, full log). Loop pauses offscreen/hidden tab.
 */

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimFrame } from "@/components/animations/shared";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, easeGsap } from "@/components/motion/tokens";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, MotionPathPlugin);

/* ─── static geometry (deterministic — no randomness anywhere) ───────────── */

const STAGES = ["commit", "build", "test", "deploy", "prod"] as const;
type StageKey = (typeof STAGES)[number];

interface Geo {
  vb: string;
  xs: readonly number[];
  cy: number;
  /** half node size */
  half: number;
  nodeR: number;
  ring: number;
  glyphScale: number;
  tickOff: number;
  tickScale: number;
  labelY: number;
  labelSize: number;
  dotR: number;
  badge: { x: number; y: number; w: number; h: number; fs: number };
}

const GEOS: Record<"full" | "compact", Geo> = {
  full: {
    vb: "0 0 560 148",
    xs: [60, 170, 280, 390, 500],
    cy: 84,
    half: 20,
    nodeR: 8,
    ring: 29,
    glyphScale: 1,
    tickOff: 18,
    tickScale: 1,
    labelY: 129,
    labelSize: 9.5,
    dotR: 4,
    badge: { x: 454, y: 12, w: 98, h: 20, fs: 9.5 },
  },
  compact: {
    vb: "0 0 400 118",
    xs: [40, 120, 200, 280, 360],
    cy: 66,
    half: 15,
    nodeR: 6,
    ring: 22,
    glyphScale: 0.75,
    tickOff: 13.5,
    tickScale: 0.85,
    labelY: 101,
    labelSize: 8,
    dotR: 3,
    badge: { x: 306, y: 8, w: 88, h: 18, fs: 8.25 },
  },
};

/* log line DOM order (fail line sits between build and test-ok) */
const LOG_PUSH = 0;
const LOG_BUILD = 1;
const LOG_FAIL = 2;
const LOG_TEST = 3;
const LOG_DEPLOY = 4;
const LOG_PROD = 5;

/* ─── invented stage glyphs (1.5px stroke, ±9 box, no real tool icons) ───── */

function Glyph({ stage }: { stage: StageKey }) {
  const common = {
    fill: "none",
    stroke: "var(--color-ink)",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (stage) {
    case "commit": // git commit: node on a branch line
      return (
        <>
          <circle r={3.4} {...common} />
          <path d="M -9 0 H -3.4 M 3.4 0 H 9" {...common} />
        </>
      );
    case "build": // isometric package cube
      return (
        <>
          <path
            d="M 0 -8.5 L 7.4 -4.2 V 4.2 L 0 8.5 L -7.4 4.2 V -4.2 Z"
            {...common}
          />
          <path d="M -7.4 -4.2 L 0 0 L 7.4 -4.2 M 0 0 V 8.5" {...common} />
        </>
      );
    case "test": // flask
      return (
        <>
          <path d="M -4 -8.5 H 4" {...common} />
          <path
            d="M -2 -8.5 V -3 L -7 6.5 Q -8.2 8.9 -5.6 8.9 L 5.6 8.9 Q 8.2 8.9 7 6.5 L 2 -3 V -8.5"
            {...common}
          />
          <path d="M -4.6 3.6 H 4.6" {...common} />
        </>
      );
    case "deploy": // up arrow (rolling out)
      return <path d="M 0 8 V -7.5 M -5.5 -2 L 0 -7.5 L 5.5 -2" {...common} />;
    case "prod": // server rack
      return (
        <>
          <rect x={-8} y={-8} width={16} height={6.6} rx={1.6} {...common} />
          <rect x={-8} y={1.4} width={16} height={6.6} rx={1.6} {...common} />
          <circle cx={-5} cy={-4.7} r={1} fill="var(--color-ink)" />
          <circle cx={-5} cy={4.7} r={1} fill="var(--color-ink)" />
        </>
      );
  }
  return null;
}

/* ─── component ──────────────────────────────────────────────────────────── */

export interface DevopsPipelineProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function DevopsPipeline({
  className,
  variant = "full",
}: DevopsPipelineProps) {
  const g = GEOS[variant];
  const reduced = useReducedMotionSafe();
  const [rootRef, active] = useIsActive<HTMLDivElement>();
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const glowId = `devops-glow-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useGSAP(
    () => {
      if (reduced) return;
      const root = rootRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);

      const rings = q(".st-ring");
      const glyphs = q(".st-glyph");
      const ticks = q(".st-tick");
      const tickPaths = q(".st-tickpath");
      const connFills = q(".conn-fill");
      const connPaths = Array.from(
        root.querySelectorAll<SVGPathElement>(".conn-path"),
      );
      const logEls = q(".log-line");
      const failLog = q(".log-fail");
      const errFlash = q(".err-flash");
      const badge = q(".ship-badge");
      const glow = q(".prod-glow");
      const dot = q(".artifact");

      const tl = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 2, // loop law: 1.5–2s between replays
        defaults: { ease: easeGsap.out },
      });

      /* success tick: badge pop 0 → 1.15 → 1 + ok tick draws (DrawSVG) */
      const tickPop = (i: number) => {
        tl.to(ticks[i], { scale: 1.15, duration: 0.15 }, ">-=0.05");
        tl.to(tickPaths[i], { drawSVG: "100%", duration: 0.25 }, "<");
        tl.to(ticks[i], { scale: 1, duration: 0.1 }, ">-=0.1");
      };

      /* artifact dot travels edge i while the connector fills left→right */
      const travel = (i: number) => {
        tl.to(dot, { opacity: 1, duration: 0.12 });
        tl.to(
          connFills[i],
          { scaleX: 1, duration: 0.5, ease: easeGsap.inOut },
          "<",
        );
        tl.to(
          dot,
          {
            duration: 0.5,
            ease: easeGsap.inOut,
            motionPath: {
              path: connPaths[i],
              align: connPaths[i],
              alignOrigin: [0.5, 0.5],
            },
          },
          "<",
        );
        // artifact is absorbed into the next stage
        tl.to(dot, { opacity: 0, duration: 0.15 }, ">-=0.05");
      };

      /* stage i executes: glyph lights, ring sweeps, log line lands, tick */
      const stageRun = (i: number, logIdx: number, ringDur: number = DUR.demo) => {
        tl.to(glyphs[i], { opacity: 1, duration: 0.2 }, "<");
        tl.to(
          rings[i],
          { strokeDashoffset: 0, duration: ringDur, ease: easeGsap.inOut },
          "<",
        );
        tl.to(logEls[logIdx], { opacity: 1, y: 0, duration: 0.3 }, ">-=0.2");
        tickPop(i);
      };

      /* every-3rd-loop test failure: red flash → retry → green (self-healing) */
      const failTest = () => {
        tl.to(glyphs[2], { opacity: 1, duration: 0.2 }, "<");
        tl.to(
          rings[2],
          { strokeDashoffset: 0, duration: DUR.demo, ease: easeGsap.inOut },
          "<",
        );
        // err flash on the test stage (pre-colored overlays, opacity only)
        tl.to(errFlash, { opacity: 1, duration: 0.12 });
        tl.to(logEls[LOG_FAIL], { opacity: 1, y: 0, duration: 0.3 }, "<");
        tl.to(
          errFlash,
          { opacity: 0.3, duration: 0.14, ease: easeGsap.inOut },
          ">-=0.1",
        );
        tl.to(errFlash, { opacity: 1, duration: 0.14, ease: easeGsap.inOut });
        // ring rewinds, err clears, ring re-runs clean
        tl.to(
          rings[2],
          { strokeDashoffset: 1, duration: 0.3, ease: easeGsap.inOut },
          "+=0.35",
        );
        tl.to(errFlash, { opacity: 0, duration: 0.25 }, "<");
        tl.to(rings[2], {
          strokeDashoffset: 0,
          duration: DUR.demo,
          ease: easeGsap.inOut,
        });
        tl.to(logEls[LOG_TEST], { opacity: 1, y: 0, duration: 0.3 }, ">-=0.2");
        tickPop(2);
      };

      const addLoop = (fail: boolean) => {
        /* snap-reset to idle at this loop's start (applies on each repeat) */
        const at = tl.duration();
        tl.set(rings, { strokeDashoffset: 1 }, at);
        tl.set(ticks, { scale: 0, transformOrigin: "50% 50%" }, at);
        tl.set(tickPaths, { drawSVG: "0%" }, at);
        tl.set(connFills, { scaleX: 0, transformOrigin: "0% 50%" }, at);
        tl.set(dot, { opacity: 0, x: 0, y: 0 }, at);
        tl.set(
          badge,
          { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" },
          at,
        );
        tl.set(glow, { opacity: 0 }, at);
        tl.set(errFlash, { opacity: 0 }, at);
        tl.set(glyphs, { opacity: 0.45 }, at);
        tl.set(logEls, { opacity: 0, y: 4 }, at);
        tl.set(failLog, { display: fail ? "block" : "none" }, at);

        /* 1 · commit — push received */
        tl.to(logEls[LOG_PUSH], { opacity: 1, y: 0, duration: 0.3 }, "+=0.1");
        tl.to(glyphs[0], { opacity: 1, duration: 0.2 }, "<+=0.1");
        tl.to(
          rings[0],
          { strokeDashoffset: 0, duration: 0.5, ease: easeGsap.inOut },
          ">-=0.05",
        );
        tickPop(0);

        /* 2 · artifact → build */
        travel(0);
        stageRun(1, LOG_BUILD);

        /* 3 · artifact → test (fails + retries on every 3rd loop) */
        travel(1);
        if (fail) failTest();
        else stageRun(2, LOG_TEST);

        /* 4 · artifact → deploy */
        travel(2);
        stageRun(3, LOG_DEPLOY);

        /* 5 · artifact → prod: glow ramps, "v2.4.1 live" badge pops */
        travel(3);
        stageRun(4, LOG_PROD, 0.5);
        tl.to(glow, { opacity: 0.18, duration: 0.4 }, "<");
        tl.to(badge, { opacity: 1, scale: 1.15, duration: 0.2 }, ">-=0.1");
        tl.to(badge, { scale: 1, duration: 0.12 });
      };

      addLoop(false);
      tl.to({}, { duration: 2 }); // inter-loop idle (matches repeatDelay)
      addLoop(false);
      tl.to({}, { duration: 2 });
      addLoop(true); // every 3rd run: flaky test → auto-retry → green

      tlRef.current = tl;
      return () => {
        tl.kill();
        tlRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [reduced, variant], revertOnUpdate: true },
  );

  /* IO + document.hidden gating (useIsActive covers both) */
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (active) tl.play();
    else tl.pause();
  }, [active, reduced, variant]);

  const { xs, cy, half, ring } = g;

  return (
    <AnimFrame
      label="CI/CD deploy pipeline demo: a commit travels through build, test, deploy and production stages, each completing with a green check while a terminal prints the deploy log. On some runs a flaky test fails and automatically retries before version 2.4.1 goes live."
      title="ci · deploy-pipeline.yml"
      tone="surface"
      className={className}
    >
      <div ref={rootRef}>
        {/* ── stage rail ── */}
        <div className="relative">
          {variant === "full" && <div className="absolute inset-0" />}
          <svg viewBox={g.vb} className="relative block h-auto w-full">
            <defs>
              <radialGradient id={glowId}>
                <stop
                  offset="0%"
                  stopColor="var(--color-brand)"
                  stopOpacity="0.5"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-brand)"
                  stopOpacity="0"
                />
              </radialGradient>
            </defs>

            {/* prod glow — pre-blurred shape, opacity-only crossfade */}
            <circle
              className="prod-glow"
              cx={xs[4]}
              cy={cy}
              r={ring + 16}
              fill={`url(#${glowId})`}
              opacity={0.18}
            />

            {/* connectors: base rail + brand fill (scaleX, origin left) */}
            {[0, 1, 2, 3].map((i) => {
              const x1 = xs[i] + ring + 3;
              const x2 = xs[i + 1] - ring - 3;
              return (
                <g key={i}>
                  <path
                    className="conn-path"
                    d={`M ${x1} ${cy} L ${x2} ${cy}`}
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth={2}
                  />
                  <rect
                    className="conn-fill"
                    x={x1}
                    y={cy - 1}
                    width={x2 - x1}
                    height={2}
                    rx={1}
                    fill="var(--color-brand)"
                  />
                </g>
              );
            })}

            {/* stages */}
            {STAGES.map((s, i) => {
              const cx = xs[i];
              return (
                <g key={s}>
                  <rect
                    x={cx - half}
                    y={cy - half}
                    width={half * 2}
                    height={half * 2}
                    rx={g.nodeR}
                    fill="var(--color-ground-alt)"
                    stroke="var(--color-ink)"
                    strokeWidth={1}
                  />
                  <g
                    transform={`translate(${cx} ${cy}) scale(${g.glyphScale})`}
                  >
                    <g className="st-glyph">
                      <Glyph stage={s} />
                    </g>
                  </g>
                  {/* progress ring: pathLength trick, starts at 12 o'clock */}
                  <g transform={`rotate(-90 ${cx} ${cy})`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={ring}
                      fill="none"
                      stroke="var(--color-line)"
                      strokeWidth={2}
                    />
                    <circle
                      className="st-ring"
                      cx={cx}
                      cy={cy}
                      r={ring}
                      fill="none"
                      stroke="var(--color-brand)"
                      strokeWidth={2}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={0}
                      opacity={0.9}
                    />
                  </g>
                  {/* err overlays — test stage only, pre-colored, opacity 0 */}
                  {i === 2 && (
                    <>
                      <rect
                        className="err-flash"
                        x={cx - half}
                        y={cy - half}
                        width={half * 2}
                        height={half * 2}
                        rx={g.nodeR}
                        fill="var(--color-alert)"
                        fillOpacity={0.06}
                        stroke="var(--color-alert)"
                        strokeWidth={1.5}
                        opacity={0}
                      />
                      <g transform={`rotate(-90 ${cx} ${cy})`}>
                        <circle
                          className="err-flash"
                          cx={cx}
                          cy={cy}
                          r={ring}
                          fill="none"
                          stroke="var(--color-alert)"
                          strokeWidth={2}
                          opacity={0}
                        />
                      </g>
                    </>
                  )}
                  {/* corner tick: ok disc + DrawSVG check */}
                  <g
                    transform={`translate(${cx + g.tickOff} ${cy - g.tickOff}) scale(${g.tickScale})`}
                  >
                    <g className="st-tick">
                      <circle
                        r={7}
                        fill="var(--color-brand)"
                        stroke="var(--color-ground)"
                        strokeWidth={1.5}
                      />
                      <path
                        className="st-tickpath"
                        d="M -3.2 0.3 L -0.9 2.7 L 3.4 -2.4"
                        fill="none"
                        stroke="var(--color-ground)"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                  <text
                    x={cx}
                    y={g.labelY}
                    textAnchor="middle"
                    fontFamily="var(--font-sans)"
                    fontSize={g.labelSize}
                    letterSpacing="0.08em"
                    fill="var(--color-ink-soft)"
                  >
                    {s.toUpperCase()}
                  </text>
                </g>
              );
            })}

            {/* artifact dot (MotionPath along connectors) */}
            <circle
              className="artifact"
              cx={xs[0]}
              cy={cy}
              r={g.dotR}
              fill="var(--color-brand)"
              opacity={0}
            />

            {/* "v2.4.1 live" badge above prod */}
            <g className="ship-badge">
              <rect
                x={g.badge.x}
                y={g.badge.y}
                width={g.badge.w}
                height={g.badge.h}
                rx={2}
                fill="var(--color-ground-alt)"
                stroke="var(--color-brand)"
                strokeOpacity={0.45}
              />
              <circle
                cx={g.badge.x + 11}
                cy={g.badge.y + g.badge.h / 2}
                r={2.2}
                fill="var(--color-brand)"
              />
              <text
                x={g.badge.x + 18}
                y={g.badge.y + g.badge.h / 2 + 0.5}
                dominantBaseline="central"
                fontFamily="var(--font-sans)"
                fontSize={g.badge.fs}
                letterSpacing="0.06em"
                fill="var(--color-brand)"
              >
                v2.4.1 live
              </text>
            </g>
          </svg>
        </div>

        {/* ── terminal log panel ── */}
        <div className="hairline-t bg-ground-alt">
          <div className="hairline-b flex items-center gap-1.5 px-4 py-2">
            <span className="size-2 rounded-full bg-alert opacity-70" />
            <span className="size-2 rounded-full bg-ground-alt opacity-70" />
            <span className="size-2 rounded-full bg-brand opacity-70" />
            <span className="label ml-2 text-muted">deploy.log</span>
          </div>
          <div className="tnum min-h-36 px-4 py-3 font-tool-mono text-xs leading-5">
            <div className="log-line">
              <span className="text-brand">$ </span>
              <span className="text-ink">git push origin main</span>
            </div>
            <div className="log-line text-ink-soft">[build] compiled in 42s</div>
            <div
              className="log-line log-fail text-alert"
              style={{ display: "none" }}
            >
              [test] 1 failed - retrying flaky spec
            </div>
            <div className="log-line text-ink-soft">[test] 148 passed</div>
            <div className="log-line text-ink-soft">
              [deploy] rolling update 3/3
            </div>
            <div className="log-line text-ink-soft">
              <span className="text-brand">[prod]</span> healthy - p95 212ms
            </div>
          </div>
        </div>
      </div>
    </AnimFrame>
  );
}
