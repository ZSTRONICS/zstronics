"use client";

/**
 * Voice-agent waveform demo — Siri-style layered sine ribbon (Canvas 2D).
 * SYNTHESIS §4 row 6 · /services/voice-agents.
 *
 * This file is the client wrapper: next/dynamic ssr:false around the canvas
 * scene + a deterministic static SVG fallback (used for SSR paint, chunk
 * loading, and prefers-reduced-motion — completed state, full transcript).
 */

import dynamic from "next/dynamic";
import { AnimFrame } from "@/components/animations/shared";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { easeCss } from "@/components/motion/tokens";

export type VoiceVariant = "full" | "compact";

export interface VoiceWaveformProps {
  className?: string;
  variant?: VoiceVariant;
}

/* ─── shared waveform math (single source for canvas scene + SVG fallback) ── */

const TAU = Math.PI * 2;

/** the 3 translucent ribbon layers — alpha per spec 0.9 / 0.45 / 0.2 */
export const LAYERS = [
  { scale: 1, alpha: 0.9, width: 1.8, off: 0 },
  { scale: 0.75, alpha: 0.45, width: 1.4, off: 1.05 },
  { scale: 0.55, alpha: 0.2, width: 1.1, off: 2.1 },
] as const;

/**
 * Normalized ribbon offset (−1..1): y = Σ Aᵢ·sin(kᵢx + ωᵢt) · envelope(x).
 * Deterministic — pure function of (t01, phi, layer). No randomness anywhere.
 */
export function waveY(t01: number, phi: number, layer: number): number {
  const env = Math.pow(Math.sin(Math.PI * t01), 1.35);
  const { scale, off } = LAYERS[layer];
  return (
    env *
    scale *
    (0.55 * Math.sin(TAU * 1.5 * t01 + phi + off) +
      0.3 * Math.sin(TAU * 2.7 * t01 - phi * 0.8 + off * 1.7) +
      0.15 * Math.sin(TAU * 4.1 * t01 + phi * 1.45 + off * 2.6))
  );
}

/* ─── transcript content (scene reveals per phase; fallback shows all) ────── */

export const TRANSCRIPT = [
  {
    tag: "CALLER",
    tagCls: "text-ink-subtle",
    cls: "text-ink-muted",
    text: "Do you have Saturday slots?",
  },
  {
    tag: "AGENT",
    tagCls: "text-accent",
    cls: "text-ink",
    text: "We do — 9:40 or 11:20. Which works?",
  },
  {
    tag: "→",
    tagCls: "text-ok",
    cls: "text-ok",
    text: "Booked. Confirmation texted.",
  },
] as const;

/** Transcript rows. `hiddenStart` = scene mode: rows start invisible and the
 *  rAF phase machine fades them in via inline opacity/transform only. */
export function TranscriptBlock({
  compact,
  hiddenStart = false,
  lineRef,
}: {
  compact: boolean;
  hiddenStart?: boolean;
  lineRef?: (el: HTMLParagraphElement | null, i: number) => void;
}) {
  return (
    <div
      className={`hairline-t px-4 font-mono ${
        compact
          ? "space-y-1 py-2.5 text-[11px] leading-4"
          : "space-y-1.5 py-3 text-xs leading-5"
      }`}
    >
      {TRANSCRIPT.map((line, i) => (
        <p
          key={line.tag}
          ref={
            lineRef
              ? (el) => {
                  lineRef(el, i);
                }
              : undefined
          }
          className={line.cls}
          style={
            hiddenStart
              ? {
                  opacity: 0,
                  transform: "translateY(6px)",
                  transition: `opacity 0.3s ${easeCss.out}, transform 0.3s ${easeCss.out}`,
                }
              : undefined
          }
        >
          <span className={line.tagCls}>{line.tag}</span> {line.text}
        </p>
      ))}
    </div>
  );
}

/* ─── static SVG fallback — completed state, deterministic path strings ───── */

function staticPath(w: number, h: number, n: number, layer: number): string {
  const H = h * 0.36;
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const y = h / 2 + waveY(t, 2.4, layer) * 0.5 * H;
    d += `${i === 0 ? "M" : "L"}${(t * w).toFixed(1)} ${y.toFixed(2)}`;
  }
  return d;
}

function StaticVoice({ variant }: { variant: VoiceVariant }) {
  const compact = variant === "compact";
  const w = compact ? 320 : 640;
  const h = compact ? 112 : 160;
  const n = compact ? 110 : 200;
  return (
    <div>
      <div className={`relative ${compact ? "h-28" : "h-40"}`}>
        <span className="mono-label absolute top-2.5 left-3 text-ink-subtle">
          call complete
        </span>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <line
            x1={0}
            y1={h / 2}
            x2={w}
            y2={h / 2}
            stroke="var(--color-line)"
            vectorEffect="non-scaling-stroke"
          />
          {LAYERS.map((layer, j) => (
            <path
              key={j}
              d={staticPath(w, h, n, j)}
              fill="none"
              stroke="var(--color-accent)"
              strokeOpacity={layer.alpha}
              strokeWidth={layer.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
      <TranscriptBlock compact={compact} />
    </div>
  );
}

/* ─── dynamic canvas scene (ssr:false, variant-matched loading fallback) ──── */

const SceneFull = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <StaticVoice variant="full" />,
});
const SceneCompact = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <StaticVoice variant="compact" />,
});

export default function VoiceWaveform({
  className,
  variant = "full",
}: VoiceWaveformProps) {
  const reduced = useReducedMotionSafe();
  return (
    <AnimFrame
      label="AI voice agent call demo: a sound-wave ribbon listens, spikes while a caller asks for Saturday appointment slots, replies offering 9:40 or 11:20, then confirms the booking with a text — transcript shown below the waveform."
      title="voice · line-01 · inbound"
      className={className}
    >
      {reduced ? (
        <StaticVoice variant={variant} />
      ) : variant === "compact" ? (
        <SceneCompact variant="compact" />
      ) : (
        <SceneFull variant="full" />
      )}
    </AnimFrame>
  );
}
