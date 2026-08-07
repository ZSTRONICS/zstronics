"use client";

/**
 * Email automation pipeline — SYNTHESIS §4 row 2 (/services/email-automation).
 * Inline SVG 4-stage pipeline (full: horizontal, compact: vertical):
 * INBOX → CLASSIFY → DRAFT → SENT. GSAP master timeline: envelope slides in,
 * classifier chips flick then one locks (scale-pop + brand border), draft
 * lines wipe in (scaleX, origin left) with a blinking caret, paper-plane
 * launches on a MotionPath arc, ok-tick draws (DrawSVG). 2–3 envelopes at
 * seeded phase offsets = "pipeline under load". Loop repeatDelay 1.5s.
 * Reduced motion / SSR first paint = completed static diagram.
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, easeGsap } from "@/components/motion/tokens";

/* ─── deterministic layout (no measurement, no randomness) ───────────────── */

interface Pt {
  x: number;
  y: number;
}

interface Layout {
  viewBox: string;
  boxW: number;
  boxH: number;
  /** station box top-left corners: INBOX, CLASSIFY, DRAFT, SENT */
  stations: Pt[];
  namePos: Pt[];
  tsPos: Pt[];
  labelAnchor: "middle" | "start";
  /** visible rails between stations */
  rails: string[];
  /** invisible dock-to-dock guides the envelope travels (no align-jump) */
  travel: [string, string];
  /** paper-plane launch arc DRAFT → SENT */
  arc: string;
  slideFrom: Pt;
  dock: Pt;
  tray: Pt;
  chip: { x: number; w: number; h: number; ys: number[]; textX: number; fs: number };
  lines: { x: number; ws: number[]; ys: number[] };
  planeStart: Pt;
  planeDock: Pt;
  badge: Pt;
  /** background envelopes ("under load") */
  bgCount: 1 | 2;
}

const FULL: Layout = {
  viewBox: "0 0 660 200",
  boxW: 104,
  boxH: 72,
  stations: [
    { x: 28, y: 70 },
    { x: 196, y: 70 },
    { x: 364, y: 70 },
    { x: 532, y: 70 },
  ],
  namePos: [
    { x: 80, y: 166 },
    { x: 248, y: 166 },
    { x: 416, y: 166 },
    { x: 584, y: 166 },
  ],
  tsPos: [
    { x: 80, y: 182 },
    { x: 248, y: 182 },
    { x: 416, y: 182 },
    { x: 584, y: 182 },
  ],
  labelAnchor: "middle",
  rails: ["M 132 106 L 196 106", "M 300 106 L 364 106", "M 468 106 L 532 106"],
  travel: ["M 80 106 L 248 106", "M 248 106 L 416 106"],
  arc: "M 416 96 C 450 40 540 36 584 96",
  slideFrom: { x: 6, y: 106 },
  dock: { x: 80, y: 106 },
  tray: { x: 80, y: 124 },
  chip: { x: 206, w: 84, h: 16, ys: [76, 98, 120], textX: 248, fs: 8.5 },
  lines: { x: 378, ws: [76, 60, 70, 44], ys: [82, 98, 114, 130] },
  planeStart: { x: 416, y: 96 },
  planeDock: { x: 584, y: 100 },
  badge: { x: 630, y: 76 },
  bgCount: 2,
};

const COMPACT: Layout = {
  viewBox: "0 0 300 492",
  boxW: 120,
  boxH: 60,
  stations: [
    { x: 24, y: 18 },
    { x: 24, y: 150 },
    { x: 24, y: 282 },
    { x: 24, y: 414 },
  ],
  namePos: [
    { x: 160, y: 44 },
    { x: 160, y: 176 },
    { x: 160, y: 308 },
    { x: 160, y: 440 },
  ],
  tsPos: [
    { x: 160, y: 61 },
    { x: 160, y: 193 },
    { x: 160, y: 325 },
    { x: 160, y: 457 },
  ],
  labelAnchor: "start",
  rails: ["M 84 78 L 84 150", "M 84 210 L 84 282", "M 84 342 L 84 414"],
  travel: ["M 84 48 L 84 180", "M 84 180 L 84 312"],
  arc: "M 84 348 C 152 366 152 414 90 438",
  slideFrom: { x: 84, y: 4 },
  dock: { x: 84, y: 48 },
  tray: { x: 84, y: 66 },
  chip: { x: 34, w: 100, h: 14, ys: [156, 174, 192], textX: 84, fs: 8 },
  lines: { x: 38, ws: [72, 56, 64], ys: [294, 310, 326] },
  planeStart: { x: 84, y: 348 },
  planeDock: { x: 84, y: 442 },
  badge: { x: 132, y: 420 },
  bgCount: 1,
};

const NAMES = ["INBOX", "CLASSIFY", "DRAFT", "SENT"] as const;
const TIMESTAMPS = ["t+0s", "t+4s", "t+9s", "t+30s"] as const;
const CHIPS = ["quote request", "support", "invoice"] as const;

const LABEL_FONT = "var(--font-sans)"; /* diagram chrome, not tool output */

/* ─── glyphs (invented, stroke 1.5, no real product icons) ───────────────── */

function EnvelopeGlyph({
  cls,
  at,
  tone,
  hidden,
}: {
  cls: string;
  at: Pt;
  tone: "brand" | "dim";
  hidden?: boolean;
}) {
  const stroke = tone === "brand" ? "var(--color-brand)" : "var(--color-muted)";
  return (
    <g className={cls} transform={`translate(${at.x} ${at.y})`} opacity={hidden ? 0 : 1}>
      <rect
        x={-10}
        y={-7}
        width={20}
        height={14}
        rx={2}
        fill="var(--color-ground-alt)"
        stroke={stroke}
        strokeWidth={1.5}
      />
      <path
        d="M -10 -7 L 0 2 L 10 -7"
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </g>
  );
}

/* ─── component ──────────────────────────────────────────────────────────── */

export interface EmailPipelineProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function EmailPipeline({
  className,
  variant = "full",
}: EmailPipelineProps) {
  const reduced = useReducedMotionSafe();
  const [sceneRef, isActive] = useIsActive<HTMLDivElement>(0.35);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const L = variant === "compact" ? COMPACT : FULL;
  const n = L.lines.ys.length;
  const lastLine = n - 1;

  useGSAP(
    () => {
      if (reduced) return; // static completed diagram stays as rendered
      gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin);

      const tl = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 1.5,
        defaults: { duration: DUR.demo, ease: easeGsap.out },
      });

      const bgEnvs = [".ep-env-b1", ...(L.bgCount > 1 ? [".ep-env-b2"] : [])];

      /* reset block — applied immediately (pre-play state) AND at t=0 of
         every loop so repeats restart cleanly. */
      const resets: Array<[gsap.TweenTarget, gsap.TweenVars]> = [
        [".ep-env-main", { x: L.slideFrom.x, y: L.slideFrom.y, autoAlpha: 0, scale: 1 }],
        [bgEnvs, { autoAlpha: 0, scale: 0.85 }],
        [".ep-hl", { autoAlpha: 0 }],
        [".ep-trail", { autoAlpha: 0 }],
        [".ep-chip", { autoAlpha: 0, y: 6, scale: 1, transformOrigin: "50% 50%" }],
        [".ep-chip-lock", { autoAlpha: 0 }],
        [".ep-line", { scaleX: 0, autoAlpha: 1, transformOrigin: "left center" }],
        [".ep-caret", { autoAlpha: 0, x: L.lines.x + 4, y: L.lines.ys[0] - 3 }],
        [".ep-plane", { autoAlpha: 0, scale: 0.5, rotation: 0 }],
        [".ep-badge", { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%" }],
        [".ep-tick", { drawSVG: "0%" }],
        [".ep-ts-ok", { autoAlpha: 0 }],
      ];
      for (const [target, vars] of resets) {
        gsap.set(target, { ...vars });
        tl.set(target, { ...vars }, 0);
      }

      /* A · t≈0.05 — envelope slides in to INBOX (t+0s) */
      tl.to(".ep-env-main", { x: L.dock.x, y: L.dock.y, autoAlpha: 1 }, 0.05);
      tl.to(".ep-hl-0", { autoAlpha: 1, duration: 0.2 }, 0.4);

      /* B · t≈0.9 — travel INBOX → CLASSIFY (rail sweep trails it) */
      tl.to(".ep-hl-0", { autoAlpha: 0, duration: 0.3 }, 1.0);
      tl.to(
        ".ep-env-main",
        {
          motionPath: { path: ".ep-mp-0", align: ".ep-mp-0", alignOrigin: [0.5, 0.5] },
          duration: 0.7,
          ease: easeGsap.inOut,
        },
        0.9,
      );
      tl.fromTo(
        ".ep-trail-0",
        { drawSVG: "0% 25%", autoAlpha: 1 },
        { drawSVG: "75% 100%", duration: 0.5, ease: "none" },
        1.0,
      );
      tl.to(".ep-trail-0", { autoAlpha: 0, duration: 0.2 }, 1.5);
      tl.to(".ep-hl-1", { autoAlpha: 1, duration: 0.2 }, 1.45);
      tl.to(".ep-env-main", { autoAlpha: 0, scale: 0.6, duration: 0.2 }, 1.6); // absorbed

      /* C · t≈1.7 — CLASSIFY (t+4s): chips flick through, one locks */
      tl.to(".ep-chip", { autoAlpha: 0.55, y: 0, duration: 0.25, stagger: 0.12 }, 1.7);
      tl.to(".ep-chip-1", { autoAlpha: 1, duration: 0.12 }, 2.2);
      tl.to(".ep-chip-1", { autoAlpha: 0.45, duration: 0.12 }, 2.34);
      tl.to(".ep-chip-2", { autoAlpha: 1, duration: 0.12 }, 2.5);
      tl.to(".ep-chip-2", { autoAlpha: 0.45, duration: 0.12 }, 2.64);
      tl.to(
        ".ep-chip-0",
        { autoAlpha: 1, scale: 1.1, duration: 0.15, ease: "power2.out" },
        2.8,
      );
      tl.to(".ep-chip-0", { scale: 1, duration: 0.15 }, 2.95);
      tl.to(".ep-chip-lock", { autoAlpha: 1, duration: 0.2 }, 2.85);
      tl.to([".ep-chip-1", ".ep-chip-2"], { autoAlpha: 0.3, duration: 0.3 }, 2.95);

      /* D · t≈3.3 — travel CLASSIFY → DRAFT */
      tl.set(".ep-env-main", { scale: 1 }, 3.3);
      tl.to(".ep-hl-1", { autoAlpha: 0, duration: 0.3 }, 3.3);
      tl.to(
        ".ep-env-main",
        {
          motionPath: { path: ".ep-mp-1", align: ".ep-mp-1", alignOrigin: [0.5, 0.5] },
          duration: 0.7,
          ease: easeGsap.inOut,
        },
        3.35,
      );
      tl.to(".ep-env-main", { autoAlpha: 1, duration: 0.15 }, 3.35);
      tl.fromTo(
        ".ep-trail-1",
        { drawSVG: "0% 25%", autoAlpha: 1 },
        { drawSVG: "75% 100%", duration: 0.5, ease: "none" },
        3.45,
      );
      tl.to(".ep-trail-1", { autoAlpha: 0, duration: 0.2 }, 3.95);
      tl.to(".ep-hl-2", { autoAlpha: 1, duration: 0.2 }, 3.9);
      tl.to(".ep-env-main", { autoAlpha: 0, scale: 0.6, duration: 0.2 }, 4.05);

      /* E · t≈4.15 — DRAFT (t+9s): lines wipe in (scaleX, origin left),
         caret blinks and hops to each finished line */
      const draftStart = 4.15;
      tl.set(".ep-caret", { autoAlpha: 1 }, draftStart);
      tl.to(
        ".ep-caret",
        {
          autoAlpha: 0,
          duration: 0.18,
          repeat: n >= 4 ? 5 : 4,
          yoyo: true,
          ease: "steps(1)",
        },
        draftStart + 0.05,
      );
      L.lines.ys.forEach((_, i) => {
        const at = draftStart + 0.1 + i * 0.2;
        tl.to(`.ep-line-${i}`, { scaleX: 1, duration: 0.35, ease: "power2.out" }, at);
        tl.set(
          ".ep-caret",
          { x: L.lines.x + L.lines.ws[i] + 4, y: L.lines.ys[i] - 3 },
          at + 0.25,
        );
      });
      const lastLineEnd = draftStart + 0.1 + lastLine * 0.2 + 0.35;
      tl.set(".ep-caret", { autoAlpha: 0 }, lastLineEnd + 0.15);

      /* F · paper-plane launches on the MotionPath arc DRAFT → SENT */
      const t6 = lastLineEnd + 0.3;
      tl.set(".ep-plane", { x: L.planeStart.x, y: L.planeStart.y, rotation: 0 }, t6);
      tl.to(".ep-plane", { autoAlpha: 1, scale: 1, duration: 0.2 }, t6);
      tl.to(".ep-line", { autoAlpha: 0.35, duration: 0.3 }, t6 + 0.2);
      tl.to(".ep-hl-2", { autoAlpha: 0, duration: 0.3 }, t6 + 0.2);
      const t7 = t6 + 0.3;
      tl.to(
        ".ep-plane",
        {
          motionPath: {
            path: ".ep-arc",
            align: ".ep-arc",
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
          duration: 0.7,
          ease: easeGsap.inOut,
        },
        t7,
      );
      tl.fromTo(
        ".ep-arc-trail",
        { drawSVG: "0% 20%", autoAlpha: 1 },
        { drawSVG: "80% 100%", duration: 0.6, ease: "none" },
        t7 + 0.05,
      );
      tl.to(".ep-arc-trail", { autoAlpha: 0, duration: 0.2 }, t7 + 0.65);
      tl.to(
        ".ep-plane",
        { x: L.planeDock.x, y: L.planeDock.y, rotation: 0, duration: 0.25 },
        t7 + 0.7,
      );

      /* G · SENT (t+30s): ok-tick badge draws, timestamp flips green */
      const t8 = t7 + 0.75;
      tl.to(".ep-hl-3", { autoAlpha: 1, duration: 0.2 }, t8 - 0.1);
      tl.to(".ep-badge", { autoAlpha: 1, scale: 1.15, duration: 0.18, ease: "power2.out" }, t8 + 0.1);
      tl.to(".ep-badge", { scale: 1, duration: 0.12 }, t8 + 0.28);
      tl.to(".ep-tick", { drawSVG: "100%", duration: 0.3 }, t8 + 0.3);
      tl.to(".ep-ts-ok", { autoAlpha: 1, duration: 0.25 }, t8 + 0.4);
      tl.to(".ep-hl-3", { autoAlpha: 0, duration: 0.35 }, t8 + 0.9);
      tl.to({}, { duration: 0.3 }, t8 + 1.0); // hold before repeatDelay

      /* background envelopes at seeded phase offsets — "pipeline under load" */
      const b1t = 0.5 + seeded(1) * 0.5;
      tl.to(
        ".ep-env-b1",
        {
          motionPath: { path: ".ep-mp-1", align: ".ep-mp-1", alignOrigin: [0.5, 0.5] },
          duration: 0.9,
          ease: easeGsap.inOut,
        },
        b1t,
      );
      tl.to(".ep-env-b1", { autoAlpha: 0.5, duration: 0.2 }, b1t);
      tl.to(".ep-env-b1", { autoAlpha: 0, duration: 0.2 }, b1t + 0.7);
      if (L.bgCount > 1) {
        const b2t = 2.3 + seeded(2) * 0.6;
        tl.to(
          ".ep-env-b2",
          {
            motionPath: { path: ".ep-mp-0", align: ".ep-mp-0", alignOrigin: [0.5, 0.5] },
            duration: 0.9,
            ease: easeGsap.inOut,
          },
          b2t,
        );
        tl.to(".ep-env-b2", { autoAlpha: 0.5, duration: 0.2 }, b2t);
        tl.to(".ep-env-b2", { autoAlpha: 0, duration: 0.2 }, b2t + 0.7);
      }

      tlRef.current = tl;
      return () => {
        tlRef.current = null;
      };
    },
    { scope: sceneRef, dependencies: [reduced, variant] },
  );

  /* IO + document.hidden gate: play only while ≥35% visible in a foreground tab */
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (isActive) tl.play();
    else tl.pause();
  }, [isActive, reduced, variant]);

  return (
    <AnimFrame
      label="Email automation pipeline diagram: an incoming email lands in the inbox at t plus 0 seconds, is classified as a quote request at t plus 4 seconds, a reply is drafted at t plus 9 seconds, and the reply is sent with a green confirmation tick at t plus 30 seconds — first response in 30 seconds."
      title="pipeline · email-triage"
      className={className}
    >
      <div ref={sceneRef} className="p-4 sm:p-5">
        <svg
          key={variant}
          viewBox={L.viewBox}
          className="block h-auto w-full"
          fill="none"
        >
          {/* rails + brand sweep trails */}
          {L.rails.map((d, i) => (
            <g key={`rail-${i}`}>
              <path d={d} stroke="var(--color-ink)" strokeWidth={2} />
              {i < 2 && (
                <path
                  className={`ep-trail ep-trail-${i}`}
                  d={d}
                  stroke="var(--color-brand)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0}
                />
              )}
            </g>
          ))}

          {/* invisible motion guides (dock-to-dock, so no align jump) */}
          <path className="ep-mp-0" d={L.travel[0]} />
          <path className="ep-mp-1" d={L.travel[1]} />
          <path className="ep-arc" d={L.arc} />
          <path
            className="ep-trail ep-arc-trail"
            d={L.arc}
            stroke="var(--color-brand)"
            strokeWidth={1.5}
            strokeLinecap="round"
            opacity={0}
          />

          {/* stations */}
          {L.stations.map((s, i) => (
            <g key={NAMES[i]}>
              <rect
                x={s.x}
                y={s.y}
                width={L.boxW}
                height={L.boxH}
                rx={4}
                fill="var(--color-ground-alt)"
                stroke="var(--color-ink)"
                strokeWidth={1}
              />
              <rect
                className={`ep-hl ep-hl-${i}`}
                x={s.x}
                y={s.y}
                width={L.boxW}
                height={L.boxH}
                rx={4}
                stroke={i === 3 ? "var(--color-brand)" : "var(--color-brand)"}
                strokeWidth={1.5}
                opacity={0}
              />
              <text
                x={L.namePos[i].x}
                y={L.namePos[i].y}
                textAnchor={L.labelAnchor}
                fontFamily={LABEL_FONT}
                fontSize={10}
                letterSpacing="0.08em"
                fill="var(--color-ink-soft)"
              >
                {NAMES[i]}
              </text>
              <text
                x={L.tsPos[i].x}
                y={L.tsPos[i].y}
                textAnchor={L.labelAnchor}
                fontFamily={LABEL_FONT}
                fontSize={10}
                fill="var(--color-muted)"
              >
                {TIMESTAMPS[i]}
              </text>
              {i === 3 && (
                <text
                  className="ep-ts-ok"
                  x={L.tsPos[3].x}
                  y={L.tsPos[3].y}
                  textAnchor={L.labelAnchor}
                  fontFamily={LABEL_FONT}
                  fontSize={10}
                  fill="var(--color-brand)"
                >
                  {TIMESTAMPS[3]}
                </text>
              )}
            </g>
          ))}

          {/* INBOX tray glyph */}
          <path
            transform={`translate(${L.tray.x} ${L.tray.y})`}
            d="M -12 -2 L -12 8 L 12 8 L 12 -2 M -12 0 L -5 0 L -3 3 L 3 3 L 5 0 L 12 0"
            stroke="var(--color-muted)"
            strokeWidth={1.5}
            strokeLinejoin="round"
          />

          {/* CLASSIFY chips (chip 0 = locked in completed state) */}
          {CHIPS.map((label, i) => (
            <g
              key={label}
              className={`ep-chip ep-chip-${i}`}
              opacity={i === 0 ? 1 : 0.35}
            >
              <rect
                x={L.chip.x}
                y={L.chip.ys[i]}
                width={L.chip.w}
                height={L.chip.h}
                rx={2}
                fill="var(--color-ground-alt)"
                stroke="var(--color-ink)"
                strokeWidth={1}
              />
              {i === 0 && (
                <rect
                  className="ep-chip-lock"
                  x={L.chip.x}
                  y={L.chip.ys[0]}
                  width={L.chip.w}
                  height={L.chip.h}
                  rx={2}
                  stroke="var(--color-brand)"
                  strokeWidth={1.5}
                />
              )}
              <text
                x={L.chip.textX}
                y={L.chip.ys[i] + L.chip.h / 2 + 3}
                textAnchor="middle"
                fontFamily={LABEL_FONT}
                fontSize={L.chip.fs}
                fill={i === 0 ? "var(--color-ink)" : "var(--color-ink-soft)"}
              >
                {label}
              </text>
            </g>
          ))}

          {/* DRAFT skeleton lines + caret */}
          {L.lines.ys.map((y, i) => (
            <rect
              key={`line-${i}`}
              className={`ep-line ep-line-${i}`}
              x={L.lines.x}
              y={y}
              width={L.lines.ws[i]}
              height={4}
              rx={1}
              fill={i === 0 ? "var(--color-ink-soft)" : "var(--color-muted)"}
            />
          ))}
          <rect
            className="ep-caret"
            width={2}
            height={10}
            fill="var(--color-brand)"
            transform={`translate(${L.lines.x + L.lines.ws[lastLine] + 4} ${
              L.lines.ys[lastLine] - 3
            })`}
            opacity={0}
          />

          {/* SENT tick badge */}
          <g className="ep-badge" transform={`translate(${L.badge.x} ${L.badge.y})`}>
            <circle r={8.5} fill="var(--color-ground-alt)" stroke="var(--color-brand)" strokeWidth={1.5} />
            <path
              className="ep-tick"
              d="M -3.5 0.5 L -1 3 L 4 -3"
              stroke="var(--color-brand)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* envelopes: main (tracked) + background traffic at seeded phases */}
          <EnvelopeGlyph cls="ep-env-main" at={L.dock} tone="brand" />
          <EnvelopeGlyph cls="ep-env-b1" at={L.dock} tone="dim" hidden />
          {L.bgCount > 1 && (
            <EnvelopeGlyph cls="ep-env-b2" at={L.dock} tone="dim" hidden />
          )}

          {/* paper plane (rests at SENT in completed state) */}
          <g
            className="ep-plane"
            transform={`translate(${L.planeDock.x} ${L.planeDock.y})`}
          >
            <path
              d="M -9 2 L 9 -6 L -1 8 L -3 2 Z"
              fill="var(--color-ground-alt)"
              stroke="var(--color-brand)"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            <path d="M -3 2 L 9 -6" stroke="var(--color-brand)" strokeWidth={1} />
          </g>
        </svg>
      </div>
    </AnimFrame>
  );
}
