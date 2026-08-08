"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ServiceAnimation } from "@/components/animations/registry";
import type { AnimationKey } from "@/content/services/types";

interface ShowcaseItem {
  key: AnimationKey;
  label: string;
  note: string;
}

const SHOWCASE: ShowcaseItem[] = [
  { key: "workflow", label: "Workflow", note: "Lead intake execution path" },
  { key: "email", label: "Email", note: "Inbox triage and draft handoff" },
  { key: "agents", label: "Agents", note: "Parallel queue execution" },
  { key: "brain", label: "Company Brain", note: "Knowledge graph with live signals" },
  { key: "devops", label: "DevOps", note: "Commit to production flow" },
  { key: "voice", label: "Voice", note: "Call handling waveform" },
  { key: "funnel", label: "Funnel", note: "Captured to booked conversion" },
  { key: "pnl", label: "P&L", note: "Reconciliation pass" },
  { key: "chatbot", label: "Chatbot", note: "Visitor to action conversation" },
  { key: "terminal", label: "Terminal", note: "Ops command trace" },
  { key: "grafana", label: "Monitoring", note: "Ops dashboard telemetry" },
  { key: "dogfood", label: "Dogfood", note: "Lead pipeline fail-safe path" },
];

const SWIPE_THRESHOLD_PX = 42;
const SWITCH_COOLDOWN_MS = 420;

/**
 * How long the "Use case" panel stays over the canvas after a switch. This
 * used to be a CSS `animation` naming `showcasePurposePop`, a keyframe that
 * was deleted in the brand rebaseline — with no keyframe the animation was a
 * no-op and the panel never reached opacity 0, so it sat permanently over the
 * demo. It is a timer now, not a keyframe: the old one animated `scale()`,
 * which the design law bans.
 */
const PURPOSE_HOLD_MS = { compact: 1600, full: 2000 } as const;

function wrapIndex(next: number, len: number): number {
  return ((next % len) + len) % len;
}

export function HomeAnimationScrollShowcase({
  variant = "full",
}: {
  variant?: "full" | "compact";
}) {
  const [index, setIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  /** the index whose "Use case" panel has already had its turn — see below */
  const [purposeRetiredFor, setPurposeRetiredFor] = useState<number | null>(null);
  const regionRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const cooldownRef = useRef<number | null>(null);

  const active = SHOWCASE[index];
  const compact = variant === "compact";
  const purposeVisible = purposeRetiredFor !== index;

  const startCooldown = useCallback(() => {
    setIsSwitching(true);
    if (cooldownRef.current !== null) {
      window.clearTimeout(cooldownRef.current);
    }
    cooldownRef.current = window.setTimeout(() => {
      setIsSwitching(false);
      cooldownRef.current = null;
    }, SWITCH_COOLDOWN_MS);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (isSwitching) return;
      startCooldown();
      setIndex((prev) => wrapIndex(prev + direction, SHOWCASE.length));
    },
    [isSwitching, startCooldown],
  );

  const jumpTo = useCallback(
    (nextIndex: number) => {
      if (isSwitching) return;
      const wrapped = wrapIndex(nextIndex, SHOWCASE.length);
      if (wrapped === index) return;
      startCooldown();
      setIndex(wrapped);
    },
    [index, isSwitching, startCooldown],
  );

  useEffect(
    () => () => {
      if (cooldownRef.current !== null) {
        window.clearTimeout(cooldownRef.current);
      }
    },
    [],
  );

  /* The "Use case" panel shows on mount and on every switch, then retires on a
     timer. Visibility is derived from "which index has already been retired"
     rather than reset with a setState in the effect body — a fresh index is
     visible by definition, so nothing has to be flipped back on. Unmounted
     rather than faded: nothing on this site fades. */
  useEffect(() => {
    const hold = compact ? PURPOSE_HOLD_MS.compact : PURPOSE_HOLD_MS.full;
    const timer = window.setTimeout(() => setPurposeRetiredFor(index), hold);
    return () => window.clearTimeout(timer);
  }, [index, compact]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement !== regionRef.current) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        step(1);
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        step(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [step]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault();
      step(1);
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      step(-1);
    }
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    if (!horizontal || Math.abs(dx) < SWIPE_THRESHOLD_PX) return;

    if (dx < 0) step(1);
    if (dx > 0) step(-1);
  };

  const stepButton =
    "min-h-11 cursor-pointer border border-line px-2.5 py-1 text-xs text-ink-soft " +
    "transition-colors duration-150 hover:border-ink hover:text-ink active:bg-ground-alt " +
    "disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-line";

  /* No frame here on purpose: every ServiceAnimation renders its own bordered
     AnimFrame, so a wrapper border would be a frame inside a frame. Rules and
     whitespace do the dividing instead. */
  return (
    <section aria-label="Interactive animation showcase">
      <div className="hairline-b flex flex-wrap items-end justify-between gap-4 pb-4">
        <div>
          <p className="label text-muted">Demo Showcase</p>
          <p className={`${compact ? "mt-1 text-xs" : "mt-1.5 text-sm"} text-ink-soft`}>
            {active.note}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous animation"
            disabled={isSwitching}
            className={stepButton}
          >
            Prev
          </button>
          <div className="tnum text-xs text-muted">
            {String(index + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")}
          </div>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next animation"
            disabled={isSwitching}
            className={stepButton}
          >
            Next
          </button>
        </div>
      </div>

      {!compact && (
        <div className="hidden flex-wrap items-center gap-1.5 pt-4 sm:flex">
          {SHOWCASE.map((item, i) => (
            <button
              key={item.key}
              type="button"
              onClick={() => jumpTo(i)}
              aria-label={`Jump to ${item.label}`}
              aria-current={i === index ? "true" : undefined}
              disabled={isSwitching}
              className={
                i === index
                  ? "label cursor-pointer border border-brand bg-brand/10 px-2.5 py-1.5 text-brand disabled:opacity-55"
                  : "label cursor-pointer border border-line px-2.5 py-1.5 text-ink-soft transition-colors duration-150 hover:border-ink hover:text-ink active:bg-ground-alt disabled:cursor-not-allowed disabled:opacity-45"
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div
        ref={regionRef}
        role="region"
        tabIndex={0}
        aria-label="Animation showcase"
        aria-busy={isSwitching}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={compact ? "pt-4" : "pt-5"}
      >
        <div
          className={`relative transition-opacity duration-150 ease-[var(--ease-brand)] ${
            isSwitching ? "opacity-80" : "opacity-100"
          }`}
        >
          {purposeVisible && (
            <div
              className="pointer-events-none absolute right-0 top-0 z-20 max-w-[min(86%,30rem)] border border-brand bg-ground px-3 py-2"
              aria-live="polite"
            >
              <p className="label text-brand">Use case</p>
              <p className="mt-1 text-xs font-medium text-ink sm:text-sm">
                {active.label}: {active.note}
              </p>
            </div>
          )}
          <ServiceAnimation
            key={active.key}
            animation={active.key}
            variant={compact ? "compact" : "full"}
            className="w-full"
          />
        </div>
      </div>

      <p className="label mt-3 text-muted">
        Swipe left/right or use Prev/Next · {active.label}
      </p>
    </section>
  );
}
