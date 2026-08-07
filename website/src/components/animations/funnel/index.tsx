"use client";

/**
 * Lead-gen funnel — `/services/lead-gen` (SYNTHESIS §4 row 7).
 *
 * Inline SVG: 3 source chips (Ads / Site / LinkedIn) emit ~20 pooled lead
 * dots that fall along MotionPath beziers into a 3-stage hairline funnel
 * (Captured → Qualified → Meeting booked). Honest drop-offs: seeded dots
 * eject sideways at each stage boundary with a mono "−n" tally; survivors
 * arc into a "BOOKED" slot stack with ok-green ticks. Per-stage mono
 * counters tick up (tabular nums). A "REPLY < 60S" badge pulses at the
 * Qualified stage (speed-to-lead). GSAP master loop, repeatDelay 1.8s.
 * Reduced motion: completed state — full stack, final counters.
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, easeGsap } from "@/components/motion/tokens";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

/* ─── deterministic fates (module scope — identical SSR/client) ──────────── */

type Fate = "drop1" | "drop2" | "booked";

function buildFates(n: number): Fate[] {
  const fates: Fate[] = [];
  for (let i = 0; i < n; i++) {
    const r1 = seeded(i * 7 + 3); // ~40% drop at Captured → Qualified
    const r2 = seeded(i * 13 + 5); // ~40% of survivors drop at Qualified → Meeting
    fates.push(r1 < 0.4 ? "drop1" : r2 < 0.4 ? "drop2" : "booked");
  }
  return fates;
}

function tally(fates: Fate[]) {
  const d1 = fates.filter((f) => f === "drop1").length;
  const d2 = fates.filter((f) => f === "drop2").length;
  return {
    captured: fates.length,
    qualified: fates.length - d1,
    booked: fates.length - d1 - d2,
    d1,
    d2,
  };
}

const FATES = { full: buildFates(20), compact: buildFates(12) } as const;
const TALLY = { full: tally(FATES.full), compact: tally(FATES.compact) } as const;

const pad = (n: number) => String(n).padStart(2, "0");

const SOURCES = ["ADS", "SITE", "LINKEDIN"] as const;
const SLOTS = [
  "TUE 09:30",
  "TUE 11:00",
  "TUE 14:30",
  "WED 10:00",
  "WED 13:30",
  "THU 09:00",
  "THU 15:30",
  "FRI 11:30",
] as const;

/* ─── geometry (all coordinates per variant) ─────────────────────────────── */

interface Stage {
  yT: number;
  yB: number;
  hwT: number;
  hwB: number;
  label: string;
  labelY: number;
}

interface Geom {
  vb: string;
  dots: number;
  dotR: number;
  spawnGap: number;
  cx: number;
  chip: { y: number; w: number; h: number; xs: readonly [number, number, number] };
  stages: Stage[];
  entryY: number;
  entrySpread: number;
  b1Y: number;
  b1Spread: number;
  b2Y: number;
  b2Spread: number;
  neckY: number;
  neckSpread: number;
  drop1End: { x: number; y: number };
  d1Label: { x: number; y: number };
  drop2End: { x: number; y: number };
  d2Label: { x: number; y: number };
  stack: { x0: number; x1: number; titleY: number; ruleY: number; rowY0: number; gap: number };
  badge: { x: number; y: number; w: number; h: number; leadX: number; leadY: number };
  fs: { chip: number; label: number; slot: number; badge: number; drop: number; title: number };
}

function makeGeom(variant: "full" | "compact"): Geom {
  if (variant === "compact") {
    return {
      vb: "0 0 380 310",
      dots: 12,
      dotR: 3,
      spawnGap: 0.22,
      cx: 150,
      chip: { y: 14, w: 66, h: 20, xs: [76, 168, 260] },
      stages: [
        { yT: 62, yB: 122, hwT: 105, hwB: 72, label: "CAPTURED", labelY: 95 },
        { yT: 130, yB: 190, hwT: 68, hwB: 40, label: "QUALIFIED", labelY: 163 },
        { yT: 198, yB: 258, hwT: 36, hwB: 13, label: "MEETING BOOKED", labelY: 276 },
      ],
      entryY: 90,
      entrySpread: 66,
      b1Y: 126,
      b1Spread: 52,
      b2Y: 194,
      b2Spread: 28,
      neckY: 254,
      neckSpread: 8,
      drop1End: { x: 288, y: 138 },
      d1Label: { x: 294, y: 126 },
      drop2End: { x: 36, y: 208 },
      d2Label: { x: 30, y: 196 },
      stack: { x0: 252, x1: 368, titleY: 196, ruleY: 204, rowY0: 218, gap: 17 },
      badge: { x: 226, y: 150, w: 92, h: 20, leadX: 206, leadY: 160 },
      fs: { chip: 9, label: 9, slot: 9, badge: 9, drop: 10, title: 9 },
    };
  }
  return {
    vb: "0 0 640 410",
    dots: 20,
    dotR: 4,
    spawnGap: 0.185,
    cx: 270,
    chip: { y: 18, w: 88, h: 26, xs: [150, 270, 390] },
    stages: [
      { yT: 86, yB: 158, hwT: 150, hwB: 105, label: "CAPTURED", labelY: 126 },
      { yT: 168, yB: 240, hwT: 100, hwB: 58, label: "QUALIFIED", labelY: 208 },
      { yT: 250, yB: 322, hwT: 52, hwB: 20, label: "MEETING BOOKED", labelY: 344 },
    ],
    entryY: 120,
    entrySpread: 95,
    b1Y: 163,
    b1Spread: 78,
    b2Y: 245,
    b2Spread: 40,
    neckY: 318,
    neckSpread: 12,
    drop1End: { x: 445, y: 182 },
    d1Label: { x: 450, y: 160 },
    drop2End: { x: 95, y: 262 },
    d2Label: { x: 88, y: 250 },
    stack: { x0: 460, x1: 620, titleY: 246, ruleY: 256, rowY0: 272, gap: 18 },
    badge: { x: 382, y: 193, w: 96, h: 22, leadX: 350, leadY: 204 },
    fs: { chip: 10, label: 11, slot: 10, badge: 11, drop: 11, title: 10 },
  };
}

/* ─── timing (demo steps ~0.6s per animation law §9) ─────────────────────── */

const FALL = 0.65; // source → stage 1 (MotionPath bezier)
const SEG1 = 0.5; // stage 1 → boundary 1
const SEG2 = 0.5; // boundary 1 → boundary 2
const NECK = 0.45; // boundary 2 → funnel neck
const DROPD = 0.5; // sideways ejection
const ARC = DUR.demo; // neck → booked stack (MotionPath arc)

const MONO: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  letterSpacing: "0.08em",
};

/* ─── component ──────────────────────────────────────────────────────────── */

export interface FunnelAnimationProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function FunnelAnimation({
  className,
  variant = "full",
}: FunnelAnimationProps) {
  const G = makeGeom(variant);
  const fates = FATES[variant];
  const T = TALLY[variant];
  const finals = [T.captured, T.qualified, T.booked];

  const reduced = useReducedMotionSafe();
  const [rootRef, active] = useIsActive<HTMLDivElement>();

  const capEl = useRef<SVGTSpanElement | null>(null);
  const qualEl = useRef<SVGTSpanElement | null>(null);
  const bookEl = useRef<SVGTSpanElement | null>(null);
  const counterRefs = [capEl, qualEl, bookEl];
  const d1El = useRef<SVGTextElement | null>(null);
  const d2El = useRef<SVGTextElement | null>(null);

  const introRef = useRef<gsap.core.Timeline | null>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const pulseRef = useRef<gsap.core.Tween | null>(null);
  const introDone = useRef(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef);
      introDone.current = false;

      const write = (el: SVGTSpanElement | null, v: number) => {
        if (el) el.textContent = pad(v);
      };
      const writeDrop = (el: SVGTextElement | null, v: number) => {
        if (el) el.textContent = `−${v}`;
      };
      const writeFinals = () => {
        write(capEl.current, T.captured);
        write(qualEl.current, T.qualified);
        write(bookEl.current, T.booked);
        writeDrop(d1El.current, T.d1);
        writeDrop(d2El.current, T.d2);
      };

      if (reduced) {
        // completed static state: markup already shows full stack + finals
        writeFinals();
        introRef.current = null;
        loopRef.current = null;
        pulseRef.current = null;
        return;
      }

      /* live tallies (closure state — reset every loop iteration) */
      let cap = 0;
      let qual = 0;
      let book = 0;
      let d1 = 0;
      let d2 = 0;
      const reset = () => {
        cap = qual = book = d1 = d2 = 0;
        write(capEl.current, 0);
        write(qualEl.current, 0);
        write(bookEl.current, 0);
      };
      reset();

      /* row assignment for booked survivors, in arrival (spawn) order */
      const bookedRow = new Map<number, number>();
      fates.forEach((f, i) => {
        if (f === "booked") bookedRow.set(i, bookedRow.size);
      });

      const spawn = (i: number) => i * G.spawnGap + seeded(i * 3 + 1) * 0.12;

      /* ── intro: funnel self-draws once, chrome fades in (~1.1s) ── */
      const intro = gsap.timeline({
        paused: true,
        onComplete: () => {
          introDone.current = true;
          loop.play();
        },
      });
      intro.fromTo(
        q(".fn-stagestroke"),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: DUR.demo, ease: easeGsap.inOut, stagger: 0.15 },
        0,
      );
      intro.fromTo(
        q(".fn-stagefill"),
        { opacity: 0 },
        { opacity: 0.5, duration: 0.4, ease: "none", stagger: 0.15 },
        0.25,
      );
      intro.fromTo(
        q(".fn-chip"),
        { opacity: 0, y: -6 },
        { opacity: 1, y: 0, duration: 0.4, ease: easeGsap.out, stagger: 0.08 },
        0.2,
      );
      intro.fromTo(
        q(".fn-slabel"),
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "none", stagger: 0.08 },
        0.45,
      );
      intro.fromTo(q(".fn-stack"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0.6);
      intro.fromTo(
        q(".fn-badgewrap"),
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "none" },
        0.7,
      );

      /* ── main loop: one batch of leads per iteration ── */
      const loop = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 1.8,
        onRepeat: reset,
      });
      // clean slate at every iteration start (pooled elements reused)
      loop.set(q(".fn-dot"), { opacity: 0 }, 0);
      loop.set(q(".fn-row"), { opacity: 0 }, 0);
      if (d1El.current && d2El.current) {
        loop.set([d1El.current, d2El.current], { opacity: 0 }, 0);
      }

      const d1Starts: number[] = [];
      const d2Starts: number[] = [];

      fates.forEach((fate, i) => {
        const dot = q(`[data-dot="${i}"]`);
        const t = spawn(i);
        const sx = G.chip.xs[i % 3];
        const sy = G.chip.y + G.chip.h;
        const ex = G.cx + (seeded(i * 5 + 2) - 0.5) * 2 * G.entrySpread;
        const bx1 = G.cx + (seeded(i * 7 + 1) - 0.5) * 2 * G.b1Spread;
        const c1y = sy + (G.entryY - sy) * 0.45;
        const c2y = G.entryY - (G.entryY - sy) * 0.45;

        // spawn: place at source, chip blips, dot falls in on a bezier
        loop.set(dot, { x: sx, y: sy }, t);
        loop.to(
          q(".fn-chip")[i % 3],
          {
            scale: 1.05,
            transformOrigin: "50% 50%",
            duration: 0.12,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut",
          },
          t,
        );
        loop.to(dot, { opacity: 1, duration: 0.15, ease: "none" }, t);
        loop.to(
          dot,
          {
            motionPath: { path: `M ${sx},${sy} C ${sx},${c1y} ${ex},${c2y} ${ex},${G.entryY}` },
            duration: FALL,
            ease: "power1.in",
          },
          t,
        );
        loop.call(() => write(capEl.current, ++cap), [], t + FALL);

        // descend Captured → boundary 1
        loop.to(dot, { x: bx1, y: G.b1Y, duration: SEG1, ease: "power1.inOut" }, t + FALL);
        const t1 = t + FALL + SEG1;

        if (fate === "drop1") {
          // honest drop-off #1: eject right, fade, tally "−n"
          d1Starts.push(t1);
          loop.call(() => writeDrop(d1El.current, ++d1), [], t1);
          loop.to(
            dot,
            { x: G.drop1End.x + seeded(i * 9 + 6) * 14, duration: DROPD, ease: "power2.out" },
            t1,
          );
          loop.to(
            dot,
            {
              y: G.drop1End.y + (seeded(i * 9 + 6) - 0.5) * 12,
              duration: DROPD,
              ease: "power1.in",
            },
            t1,
          );
          loop.to(dot, { opacity: 0, duration: 0.35, ease: "none" }, t1 + 0.15);
          return;
        }

        // survived boundary 1 → Qualified counter ticks
        loop.call(() => write(qualEl.current, ++qual), [], t1);
        const bx2 = G.cx + (seeded(i * 11 + 4) - 0.5) * 2 * G.b2Spread;
        loop.to(dot, { x: bx2, y: G.b2Y, duration: SEG2, ease: "power1.inOut" }, t1);
        const t2 = t1 + SEG2;

        if (fate === "drop2") {
          // honest drop-off #2: eject left, fade, tally "−n"
          d2Starts.push(t2);
          loop.call(() => writeDrop(d2El.current, ++d2), [], t2);
          loop.to(
            dot,
            { x: G.drop2End.x - seeded(i * 9 + 6) * 14, duration: DROPD, ease: "power2.out" },
            t2,
          );
          loop.to(
            dot,
            {
              y: G.drop2End.y + (seeded(i * 9 + 6) - 0.5) * 12,
              duration: DROPD,
              ease: "power1.in",
            },
            t2,
          );
          loop.to(dot, { opacity: 0, duration: 0.35, ease: "none" }, t2 + 0.15);
          return;
        }

        // survivor → funnel neck → Meeting booked
        const nx = G.cx + (seeded(i * 13 + 2) - 0.5) * 2 * G.neckSpread;
        loop.to(dot, { x: nx, y: G.neckY, duration: NECK, ease: "power1.in" }, t2);
        const t3 = t2 + NECK;
        loop.call(() => write(bookEl.current, ++book), [], t3);

        // arc into the booked stack; row pops with ok tick
        const r = bookedRow.get(i) ?? 0;
        const rowY = G.stack.rowY0 + r * G.stack.gap;
        loop.to(
          dot,
          {
            motionPath: {
              path: `M ${nx},${G.neckY} C ${nx + 10},${G.neckY + 34} ${G.stack.x0 - 64},${rowY - 4} ${G.stack.x0 + 6},${rowY - 4}`,
            },
            duration: ARC,
            ease: "power2.inOut",
          },
          t3,
        );
        const tArr = t3 + ARC;
        loop.to(dot, { opacity: 0, duration: 0.18, ease: "none" }, tArr - 0.02);

        const row = q(`[data-row="${r}"]`);
        const tick = q(`[data-row="${r}"] .fn-tick`);
        loop.fromTo(
          row,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.25, ease: easeGsap.out },
          tArr - 0.08,
        );
        loop.fromTo(
          tick,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.25, ease: "power2.out" },
          tArr,
        );
        loop.fromTo(
          tick,
          { scale: 0.4, transformOrigin: "50% 50%" },
          { scale: 1.15, duration: 0.16, ease: "power2.out" },
          tArr,
        );
        loop.to(tick, { scale: 1, duration: 0.12, ease: "power1.inOut" }, tArr + 0.16);
      });

      // drop labels drift in the ejection direction on first drop of the cycle
      if (d1El.current && d1Starts.length > 0) {
        loop.fromTo(
          d1El.current,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.3, ease: easeGsap.out },
          Math.min(...d1Starts),
        );
      }
      if (d2El.current && d2Starts.length > 0) {
        loop.fromTo(
          d2El.current,
          { opacity: 0, x: 8 },
          { opacity: 1, x: 0, duration: 0.3, ease: easeGsap.out },
          Math.min(...d2Starts),
        );
      }

      /* ── speed-to-lead badge pulse at Qualified ── */
      const pulse = gsap.to(q(".fn-badge"), {
        scale: 1.045,
        transformOrigin: "50% 50%",
        duration: 0.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
      });

      introRef.current = intro;
      loopRef.current = loop;
      pulseRef.current = pulse;
    },
    { scope: rootRef, dependencies: [reduced, variant], revertOnUpdate: true },
  );

  /* IO + document.hidden gating: play while visible+foreground, else pause */
  useEffect(() => {
    if (reduced) return;
    const intro = introRef.current;
    const loop = loopRef.current;
    const pulse = pulseRef.current;
    if (!intro || !loop) return;
    if (active) {
      intro.play();
      pulse?.play();
      if (introDone.current) loop.play();
    } else {
      intro.pause();
      loop.pause();
      pulse?.pause();
    }
  }, [active, reduced, variant]);

  const trap = (s: Stage) =>
    `M ${G.cx - s.hwT},${s.yT} L ${G.cx + s.hwT},${s.yT} L ${G.cx + s.hwB},${s.yB} L ${G.cx - s.hwB},${s.yB} Z`;

  const slots = SLOTS.slice(0, T.booked);

  return (
    <AnimFrame
      label={`Lead-generation funnel demo: ${T.captured} leads captured from ads, website and LinkedIn; ${T.qualified} qualified with first reply in under 60 seconds; ${T.booked} meetings booked. Drop-off at each stage is shown honestly (minus ${T.d1}, then minus ${T.d2}).`}
      title="funnel · speed-to-lead.live"
      className={className}
    >
      <div ref={rootRef} className="graph-grid">
        <svg viewBox={G.vb} className="block h-auto w-full">
          {/* funnel stages — tone fill + hairline stroke (self-draws in intro) */}
          {G.stages.map((s) => (
            <path
              key={`f-${s.label}`}
              className="fn-stagefill"
              d={trap(s)}
              fill="var(--color-raised)"
              opacity={0.5}
            />
          ))}
          {G.stages.map((s) => (
            <path
              key={`s-${s.label}`}
              className="fn-stagestroke"
              d={trap(s)}
              pathLength={1}
              fill="none"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
              style={{ strokeDasharray: "1 1" }}
            />
          ))}

          {/* per-stage mono labels + live counters (tabular nums) */}
          {G.stages.map((s, si) => (
            <text
              key={`l-${s.label}`}
              className="fn-slabel"
              x={G.cx}
              y={s.labelY}
              textAnchor="middle"
              fontSize={G.fs.label}
              fill="var(--color-ink-muted)"
              style={MONO}
            >
              {s.label}
              <tspan dx={G.fs.label * 0.55} fill="var(--color-ink-subtle)">
                ·
              </tspan>
              <tspan
                className="tnum"
                dx={G.fs.label * 0.55}
                fill="var(--color-ink)"
                ref={counterRefs[si]}
              >
                {pad(finals[si])}
              </tspan>
            </text>
          ))}

          {/* honest drop-off tallies at the two stage boundaries */}
          <text
            ref={d1El}
            x={G.d1Label.x}
            y={G.d1Label.y}
            textAnchor="start"
            fontSize={G.fs.drop}
            fill="var(--color-warn)"
            style={MONO}
          >
            {`−${T.d1}`}
          </text>
          <text
            ref={d2El}
            x={G.d2Label.x}
            y={G.d2Label.y}
            textAnchor="end"
            fontSize={G.fs.drop}
            fill="var(--color-warn)"
            style={MONO}
          >
            {`−${T.d2}`}
          </text>

          {/* speed-to-lead badge at Qualified */}
          <g className="fn-badgewrap">
            <line
              className="fn-lead"
              x1={G.badge.leadX}
              y1={G.badge.leadY}
              x2={G.badge.x}
              y2={G.badge.leadY}
              stroke="var(--color-line-strong)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <g className="fn-badge">
              <rect
                x={G.badge.x}
                y={G.badge.y}
                width={G.badge.w}
                height={G.badge.h}
                rx={2}
                fill="var(--color-raised)"
                stroke="var(--color-line-strong)"
              />
              <text
                x={G.badge.x + G.badge.w / 2}
                y={G.badge.y + G.badge.h / 2 + 0.5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={G.fs.badge}
                fill="var(--color-accent)"
                style={MONO}
              >
                {"REPLY < 60S"}
              </text>
            </g>
          </g>

          {/* booked stack chrome: title + rules (empty slots = capacity) */}
          <g className="fn-stack">
            <text
              x={G.stack.x0}
              y={G.stack.titleY}
              fontSize={G.fs.title}
              fill="var(--color-ink-subtle)"
              style={MONO}
            >
              BOOKED
            </text>
            <line
              x1={G.stack.x0}
              y1={G.stack.ruleY}
              x2={G.stack.x1}
              y2={G.stack.ruleY}
              stroke="var(--color-line-strong)"
              strokeWidth={1}
            />
            {slots.map((slot, r) => (
              <line
                key={slot}
                x1={G.stack.x0}
                y1={G.stack.rowY0 + r * G.stack.gap + 6}
                x2={G.stack.x1}
                y2={G.stack.rowY0 + r * G.stack.gap + 6}
                stroke="var(--color-line)"
                strokeWidth={1}
              />
            ))}
          </g>

          {/* booked rows — revealed one by one as survivors arrive */}
          {slots.map((slot, r) => {
            const rowY = G.stack.rowY0 + r * G.stack.gap;
            return (
              <g key={slot} className="fn-row" data-row={r}>
                <g transform={`translate(${G.stack.x0 + 2},${rowY - 8})`}>
                  <path
                    className="fn-tick"
                    d="M0,4.5 L3,7.5 L8.5,0.5"
                    pathLength={1}
                    fill="none"
                    stroke="var(--color-ok)"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ strokeDasharray: "1 1" }}
                  />
                </g>
                <text
                  className="tnum"
                  x={G.stack.x0 + 18}
                  y={rowY}
                  fontSize={G.fs.slot}
                  fill="var(--color-ink-muted)"
                  style={MONO}
                >
                  {slot}
                </text>
              </g>
            );
          })}

          {/* source chips */}
          {SOURCES.map((label, s) => (
            <g key={label} className="fn-chip">
              <rect
                x={G.chip.xs[s] - G.chip.w / 2}
                y={G.chip.y}
                width={G.chip.w}
                height={G.chip.h}
                rx={2}
                fill="var(--color-raised)"
                stroke="var(--color-line-strong)"
              />
              <text
                x={G.chip.xs[s]}
                y={G.chip.y + G.chip.h / 2 + 0.5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={G.fs.chip}
                fill="var(--color-ink-muted)"
                style={MONO}
              >
                {label}
              </text>
            </g>
          ))}

          {/* pooled lead dots (reused every loop iteration) */}
          {Array.from({ length: G.dots }, (_, i) => (
            <circle
              key={i}
              className="fn-dot"
              data-dot={i}
              cx={0}
              cy={0}
              r={G.dotR}
              fill="var(--color-accent)"
              opacity={0}
            />
          ))}
        </svg>
      </div>
    </AnimFrame>
  );
}
