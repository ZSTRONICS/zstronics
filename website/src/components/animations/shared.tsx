"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

/* ─── canvasArbiter — ≤1 canvas loop running at a time (animation law §5) ── */

let activeToken: symbol | null = null;
const waiters = new Set<() => void>();

export const canvasArbiter = {
  /** Try to become the running canvas. Returns token when acquired, null when busy. */
  acquire(): symbol | null {
    if (activeToken) return null;
    activeToken = Symbol("canvas");
    return activeToken;
  },
  release(token: symbol | null) {
    if (token && activeToken === token) {
      activeToken = null;
      waiters.forEach((w) => w());
    }
  },
  /** subscribe to "a slot freed up" — returns unsubscribe */
  onFree(cb: () => void) {
    waiters.add(cb);
    return () => waiters.delete(cb);
  },
  /** test hook */
  _reset() {
    activeToken = null;
    waiters.clear();
  },
};

/**
 * Hook for canvas scenes: true while THIS component may run its rAF loop
 * (visible + foreground + arbiter slot held). Re-queues when a slot frees.
 */
export function useCanvasSlot<T extends Element = HTMLDivElement>(): [
  React.RefObject<T | null>,
  boolean,
] {
  const [ref, active] = useIsActive<T>();
  const [running, setRunning] = useState(false);
  const tokenRef = useRef<symbol | null>(null);

  useEffect(() => {
    if (!active) {
      canvasArbiter.release(tokenRef.current);
      tokenRef.current = null;
      queueMicrotask(() => setRunning(false));
      return;
    }
    const tryAcquire = () => {
      if (tokenRef.current) return;
      const t = canvasArbiter.acquire();
      if (t) {
        tokenRef.current = t;
        queueMicrotask(() => setRunning(true));
      }
    };
    tryAcquire();
    const unsub = canvasArbiter.onFree(tryAcquire);
    return () => {
      unsub();
      canvasArbiter.release(tokenRef.current);
      tokenRef.current = null;
      queueMicrotask(() => setRunning(false));
    };
  }, [active]);

  return [ref, running];
}

/* ─── AnimFrame — shared panel chrome for every service demo ─────────────── */

export interface AnimFrameProps {
  /** accessible description of what the diagram shows */
  label: string;
  /** mono title in the panel header, e.g. "workflow · lead-routing.json" */
  title: string;
  children: ReactNode;
  className?: string;
  /**
   * `panel` (default) and `surface` are paper tones for diagrammatic demos.
   * `screen` is the dark bezel — tool-authentic demos ONLY (grafana, terminal),
   * where the real tool is dark and a light re-skin would be a lie.
   */
  tone?: "panel" | "surface" | "screen";
}

const TONES = {
  panel: "bg-ground-alt border-ink",
  surface: "bg-ground border-line",
  screen: "screen-frame",
} as const;

/**
 * Figure chrome for every service demo: a mono header strip with a status dot
 * over a hairline sheet. Children are the animation.
 */
export function AnimFrame({
  label,
  title,
  children,
  className = "",
  tone = "panel",
}: AnimFrameProps) {
  const reduced = useReducedMotionSafe();
  const screen = tone === "screen";
  return (
    <figure
      role="img"
      aria-label={label}
      className={`overflow-hidden ${
        screen ? "" : "border"
      } ${TONES[tone]} ${className}`}
    >
      <figcaption
        aria-hidden
        className={`flex items-center gap-2.5 px-4 py-2.5 ${
          screen ? "border-b border-ground/20" : "hairline-b"
        }`}
      >
        {/* square, and pulsing on the brand's own 1.2s curve — the header
            strip is our chrome, not the imitated tool's, so radius 0 and
            `.mark-pulse` apply here rather than a round LED. */}
        <span className={`size-2 bg-brand ${reduced ? "" : "mark-pulse"}`} />
        <span className={`label ${screen ? "text-ground" : "text-ink-soft"}`}>
          {title}
        </span>
        <span
          className={`label ml-auto ${screen ? "text-ground/60" : "text-muted"}`}
        >
          {reduced ? "static view" : "live"}
        </span>
      </figcaption>
      <div aria-hidden className="relative">
        {children}
      </div>
    </figure>
  );
}

/* ─── deterministic pseudo-random (animation law §3) ─────────────────────── */

/** Seeded 0..1 — stable across SSR/hydration. Never Math.random() in render. */
export function seeded(i: number): number {
  return ((i * 9301 + 49297) % 233280) / 233280;
}
