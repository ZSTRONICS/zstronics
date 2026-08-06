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
  const regionRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const cooldownRef = useRef<number | null>(null);

  const active = SHOWCASE[index];
  const compact = variant === "compact";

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

  return (
    <section
      className="rounded-[var(--radius-panel)] border border-line-strong bg-panel"
      aria-label="Interactive animation showcase"
    >
      <div className={`hairline-b flex items-center justify-between gap-3 ${compact ? "px-3 py-2.5" : "px-4 py-3 sm:px-5"}`}>
        <div>
          <p className="mono-label text-ink-subtle">Demo Showcase</p>
          <p className={`${compact ? "mt-0.5 text-xs" : "mt-1 text-sm"} text-ink-muted`}>{active.note}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous animation"
            disabled={isSwitching}
            className="rounded-[var(--radius-sharp)] border border-line px-2 py-1 text-xs text-ink-subtle transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
          >
            Prev
          </button>
          <div className="tnum font-mono text-xs text-ink-subtle">
            {String(index + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")}
          </div>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next animation"
            disabled={isSwitching}
            className="rounded-[var(--radius-sharp)] border border-line px-2 py-1 text-xs text-ink-subtle transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
          >
            Next
          </button>
        </div>
      </div>

      <div
        ref={regionRef}
        role="region"
        tabIndex={0}
        aria-label="Animation showcase"
        aria-busy={isSwitching}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`relative overflow-hidden outline-none ${compact ? "min-h-[16.5rem]" : "min-h-[20rem] sm:min-h-[24rem]"}`}
      >
        <div
          key={`purpose-${index}`}
          className={`pointer-events-none absolute top-12 right-3 z-[120] w-auto max-w-[min(82%,26rem)] rounded-[var(--radius-panel)] border border-accent/80 bg-canvas/96 px-3 py-2 shadow-[0_8px_22px_rgba(0,0,0,0.38)] sm:top-3 sm:max-w-[min(86%,30rem)] ${compact ? "animate-[showcasePurposePop_1600ms_var(--ease-out-industrial)_forwards]" : "animate-[showcasePurposePop_2000ms_var(--ease-out-industrial)_forwards]"}`}
          aria-live="polite"
        >
          <p className="mono-label text-accent">Use case</p>
          <p className="mt-0.5 text-xs sm:text-sm font-medium text-ink">{active.label}: {active.note}</p>
        </div>
        <div
          className={`${compact ? "p-3" : "p-4 pt-14 sm:p-5 sm:pt-14"} transition-opacity duration-300 ease-[var(--ease-out-industrial)] ${isSwitching ? "opacity-80" : "opacity-100"}`}
        >
          <ServiceAnimation key={active.key} animation={active.key} variant={compact ? "compact" : "full"} className="w-full" />
        </div>
        <div className={`absolute left-3 right-3 top-3 z-[110] hidden items-center gap-1.5 overflow-x-auto whitespace-nowrap pr-28 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${compact ? "" : "sm:flex"}`}>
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
                  ? "mono-label rounded-[var(--radius-sharp)] border border-accent bg-accent/15 px-2 py-1 text-accent disabled:opacity-55"
                  : "mono-label rounded-[var(--radius-sharp)] border border-line bg-canvas/75 px-2 py-1 text-ink-subtle transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
              }
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className={`pointer-events-none absolute ${compact ? "right-3 bottom-3 px-2 py-0.5" : "right-4 bottom-4 px-2.5 py-1"} rounded-[var(--radius-sharp)] border border-line bg-raised`}>
          <p className="mono-label text-ink-subtle">Swipe left/right or use Prev/Next · {active.label}</p>
        </div>
      </div>
    </section>
  );
}
