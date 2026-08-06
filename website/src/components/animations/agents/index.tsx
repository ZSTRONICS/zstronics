"use client";

/**
 * agents — AI agents working a task queue (SYNTHESIS §4, row 3).
 *
 * Hybrid DOM+SVG demo: DOM task cards fly (Motion `layoutId` shared-element)
 * from a queue column to SVG agent avatars whose progress rings fill via
 * stroke-dashoffset; completed cards land in a done stack with a green tick
 * while a tabular-nums counter ticks up. The "Escalate: pricing exception"
 * card routes to an amber human-review slot instead — human-in-the-loop.
 *
 * Engine: Motion (`m.*` via LazyMotion). The site provider only loads
 * `domAnimation`, so this leaf nests `domMax` (required for layout/layoutId).
 * Rings + thinking pulse are driven by a single rAF clock writing to refs
 * (never React state at 60fps), so IO/`document.hidden` pause freezes
 * everything coherently. Deterministic: all durations seeded, no
 * Math.random()/Date.now() in render. Reduced motion: settled scene — queue
 * empty, done stack full, review slot occupied, counter final.
 */

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domMax, m } from "motion/react";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { useInViewOnce, useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, EASE } from "@/components/motion/tokens";

/* ─── timeline constants ─────────────────────────────────────────────────── */

/** layoutId shared-element flight duration (s) */
const FLIGHT = 0.45;
/** timeline step between queue dispatches (s) — animation law §9 */
const DISPATCH = 0.6;
/** settled hold before the queue recycles ≈ repeatDelay (s) */
const HOLD = 1.8;
/** counter baseline — never counts from zero (documented anti-pattern) */
const BASE_DONE = 47;

/* ─── task + variant config ──────────────────────────────────────────────── */

interface Task {
  label: string;
  kind: "auto" | "human";
  /** seed index for the deterministic work duration */
  seed: number;
}

const T_REFUND: Task = { label: "Refund order #8412", kind: "auto", seed: 0 };
const T_INVOICE: Task = { label: "Chase invoice INV-2201", kind: "auto", seed: 1 };
const T_CRM: Task = { label: "Update CRM: Acme Corp", kind: "auto", seed: 2 };
const T_ESCALATE: Task = { label: "Escalate: pricing exception", kind: "human", seed: 3 };
const T_DEMO: Task = { label: "Book demo call", kind: "auto", seed: 4 };

interface Config {
  tasks: Task[];
  agents: number;
}

const CONFIGS: Record<"full" | "compact", Config> = {
  full: { tasks: [T_REFUND, T_INVOICE, T_CRM, T_ESCALATE, T_DEMO], agents: 3 },
  compact: { tasks: [T_REFUND, T_INVOICE, T_ESCALATE, T_DEMO], agents: 2 },
};

/** seeded work duration 1.3–2.9s — spread the seeds so agents visibly overlap */
function taskDur(seed: number): number {
  return 1.3 + seeded(seed * 13 + 7) * 1.6;
}

/* ─── deterministic schedule (pure — computed once per variant) ──────────── */

type Ev =
  | { t: number; type: "assign"; task: number; agent: number; dur: number }
  | { t: number; type: "complete"; task: number; agent: number }
  | { t: number; type: "escalate"; task: number };

interface Schedule {
  events: Ev[];
  /** cycle time at which the queue recycles (last event + HOLD) */
  recycleAt: number;
  /** task indices in completion order (for the settled done stack) */
  doneOrder: number[];
  autoCount: number;
}

function buildSchedule(cfg: Config): Schedule {
  const events: Ev[] = [];
  const freeAt: number[] = Array.from({ length: cfg.agents }, () => 0);
  let dispatch = 0.35;

  cfg.tasks.forEach((task, i) => {
    if (task.kind === "human") {
      events.push({ t: dispatch, type: "escalate", task: i });
      dispatch += DISPATCH;
      return;
    }
    // earliest-free agent picks up the task (honest parallel work)
    let agent = 0;
    for (let a = 1; a < cfg.agents; a++) {
      if (freeAt[a] < freeAt[agent]) agent = a;
    }
    const start = Math.max(dispatch, freeAt[agent] + 0.3);
    const dur = taskDur(task.seed);
    const done = start + FLIGHT + dur;
    events.push({ t: start, type: "assign", task: i, agent, dur });
    events.push({ t: done, type: "complete", task: i, agent });
    freeAt[agent] = done;
    dispatch += DISPATCH;
  });

  events.sort((a, b) => a.t - b.t);
  const end = events.reduce((mx, e) => Math.max(mx, e.t), 0);
  const doneOrder = events
    .filter((e): e is Extract<Ev, { type: "complete" }> => e.type === "complete")
    .map((e) => e.task);
  return { events, recycleAt: end + HOLD, doneOrder, autoCount: doneOrder.length };
}

/* ─── scene state (discrete events only — never per-frame setState) ──────── */

type Phase = "queued" | "working" | "done" | "review";

interface Scene {
  cycle: number;
  phases: Phase[];
  /** agent index → task index currently held */
  agentTask: (number | null)[];
  /** completed task indices in completion order */
  doneOrder: number[];
  /** cumulative counter — never resets on loop replays */
  doneCount: number;
}

function settledScene(cfg: Config, sched: Schedule): Scene {
  return {
    cycle: 0,
    phases: cfg.tasks.map((t) => (t.kind === "human" ? "review" : "done")),
    agentTask: Array.from({ length: cfg.agents }, () => null),
    doneOrder: sched.doneOrder,
    doneCount: BASE_DONE + sched.autoCount,
  };
}

/* ─── invented agent glyphs (1.5px stroke, mono symbol family) ───────────── */

function AgentGlyph({ idx }: { idx: number }) {
  const stroke = "var(--color-ink-muted)";
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (idx === 0) {
    // executor: diamond + core dot
    return (
      <g {...common}>
        <path d="M36 29 43 36 36 43 29 36Z" />
        <circle cx="36" cy="36" r="1.4" fill={stroke} stroke="none" />
      </g>
    );
  }
  if (idx === 1) {
    // dispatcher: double chevron
    return (
      <g {...common}>
        <path d="m31 30 6 6-6 6" />
        <path d="m38 30 6 6-6 6" />
      </g>
    );
  }
  // notifier: broadcast arcs
  return (
    <g {...common}>
      <path d="M31 41a5 5 0 0 1 10 0" />
      <path d="M27 41a9 9 0 0 1 18 0" />
      <circle cx="36" cy="41" r="1.4" fill={stroke} stroke="none" />
    </g>
  );
}

/* ─── component ──────────────────────────────────────────────────────────── */

const MICRO_LABEL =
  "font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle";

export interface AgentsAnimationProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function AgentsAnimation({
  className,
  variant = "full",
}: AgentsAnimationProps) {
  const uid = useId();
  const reduced = useReducedMotionSafe();
  const [ioRef, inViewOnce] = useInViewOnce<HTMLDivElement>();
  const [activeRef, active] = useIsActive<HTMLDivElement>();

  const cfg = CONFIGS[variant];
  const schedule = useMemo(() => buildSchedule(cfg), [cfg]);
  const settledView = useMemo(() => settledScene(cfg, schedule), [cfg, schedule]);

  // deterministic first paint = settled scene (server snapshot of reduced=true)
  const [scene, setScene] = useState<Scene>(settledView);
  const view = reduced ? settledView : scene;

  /* rAF clock state — refs only (animation law §4) */
  const tRef = useRef(0);
  const evIdx = useRef(0);
  const workRef = useRef<({ start: number; dur: number } | null)[]>(
    Array.from({ length: cfg.agents }, () => null),
  );
  const bootedRef = useRef(false);
  const ringRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pulseRefs = useRef<(SVGGElement | null)[]>([]);

  const setRoot = (el: HTMLDivElement | null) => {
    ioRef.current = el;
    activeRef.current = el;
  };

  /* boot: first time in view with motion allowed → reset to a fresh queue */
  useEffect(() => {
    if (reduced || !inViewOnce || bootedRef.current) return;
    bootedRef.current = true;
    tRef.current = 0;
    evIdx.current = 0;
    workRef.current = Array.from({ length: cfg.agents }, () => null);
    setScene({
      cycle: 1,
      phases: cfg.tasks.map<Phase>(() => "queued"),
      agentTask: Array.from({ length: cfg.agents }, () => null),
      doneOrder: [],
      doneCount: BASE_DONE + schedule.autoCount,
    });
  }, [reduced, inViewOnce, cfg, schedule]);

  /* the scheduler loop — runs only while visible + foreground + motion-ok */
  useEffect(() => {
    if (reduced || !inViewOnce || !active) return;
    let raf = 0;
    let last = performance.now();

    const applyEvent = (ev: Ev) => {
      if (ev.type === "assign") {
        workRef.current[ev.agent] = { start: ev.t, dur: ev.dur };
        setScene((s) => {
          const phases = s.phases.slice();
          phases[ev.task] = "working";
          const agentTask = s.agentTask.slice();
          agentTask[ev.agent] = ev.task;
          return { ...s, phases, agentTask };
        });
      } else if (ev.type === "complete") {
        workRef.current[ev.agent] = null;
        setScene((s) => {
          const phases = s.phases.slice();
          phases[ev.task] = "done";
          const agentTask = s.agentTask.slice();
          agentTask[ev.agent] = null;
          return {
            ...s,
            phases,
            agentTask,
            doneOrder: [...s.doneOrder, ev.task],
            doneCount: s.doneCount + 1,
          };
        });
      } else {
        setScene((s) => {
          const phases = s.phases.slice();
          phases[ev.task] = "review";
          return { ...s, phases };
        });
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1); // delta-time clamped
      last = now;
      tRef.current += dt;
      const t = tRef.current;

      // fire due timeline events
      const evs = schedule.events;
      while (evIdx.current < evs.length) {
        const ev = evs[evIdx.current];
        if (ev.t > t) break;
        evIdx.current += 1;
        applyEvent(ev);
      }

      // drive rings + thinking pulse via direct DOM writes (dashoffset/transform only)
      for (let a = 0; a < cfg.agents; a++) {
        const w = workRef.current[a];
        const ring = ringRefs.current[a];
        const grp = pulseRefs.current[a];
        if (w) {
          const p = Math.min(Math.max((t - w.start - FLIGHT) / w.dur, 0), 1);
          if (ring) ring.style.strokeDashoffset = String(1 - p);
          if (grp) {
            grp.style.transform = `scale(${(1 + 0.03 * Math.sin((t - w.start) * 5)).toFixed(4)})`;
          }
        } else {
          if (ring) ring.style.strokeDashoffset = "1";
          if (grp) grp.style.transform = "scale(1)";
        }
      }

      // recycle the queue after the settled hold (repeatDelay ≈ 1.8s)
      if (t >= schedule.recycleAt) {
        tRef.current = 0;
        evIdx.current = 0;
        workRef.current = Array.from({ length: cfg.agents }, () => null);
        setScene((s) => ({
          cycle: s.cycle + 1,
          phases: cfg.tasks.map<Phase>(() => "queued"),
          agentTask: Array.from({ length: cfg.agents }, () => null),
          doneOrder: [],
          doneCount: s.doneCount, // cumulative — keeps ticking up
        }));
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduced, inViewOnce, active, cfg, schedule]);

  /* render helpers */
  const lid = (i: number) => `${uid}c${view.cycle}t${i}`;
  const queued: number[] = [];
  cfg.tasks.forEach((_, i) => {
    if (view.phases[i] === "queued") queued.push(i);
  });
  const reviewIdx = view.phases.findIndex((p) => p === "review");
  const compact = variant === "compact";
  const layoutT = { layout: { duration: FLIGHT, ease: EASE.inOut } };

  return (
    <AnimFrame
      label={`Demo: ${cfg.agents} AI agents work a shared task queue in parallel. Task cards fly from the queue to an agent, a progress ring fills while the agent executes, and finished tasks land in a done stack with green ticks as the done counter increases. The pricing-exception task routes to an amber human-review slot instead of an agent — human-in-the-loop by design.`}
      title="agents · task-queue.live"
      className={className}
    >
      {/* site provider only loads domAnimation; layout/layoutId need domMax */}
      <LazyMotion features={domMax} strict>
        <div ref={setRoot} className={compact ? "p-3.5" : "p-4 sm:p-5"}>
          <div
            className={`grid gap-4 ${
              compact
                ? "grid-cols-[minmax(0,9fr)_minmax(0,10fr)]"
                : "grid-cols-[minmax(0,9fr)_minmax(0,11fr)] sm:gap-5"
            }`}
          >
            {/* ── queue column ── */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className={MICRO_LABEL}>queue</span>
                <span className={`${MICRO_LABEL} tnum`}>
                  {String(queued.length).padStart(2, "0")}
                </span>
              </div>
              <ul
                className={`mt-1.5 flex flex-col gap-1.5 ${
                  compact ? "min-h-[138px]" : "min-h-[174px]"
                }`}
              >
                {queued.map((i, q) => {
                  const task = cfg.tasks[i];
                  return (
                    <m.li
                      key={lid(i)}
                      layoutId={lid(i)}
                      layout="position"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: DUR.slow,
                        ease: EASE.out,
                        delay: q * 0.05,
                        ...layoutT,
                      }}
                      className="flex items-center gap-2 rounded-[var(--radius-sharp)] border border-line bg-raised px-2.5 py-1.5"
                    >
                      <span
                        className={`size-1.5 shrink-0 rounded-full ${
                          task.kind === "human" ? "bg-warn" : "bg-ink-subtle"
                        }`}
                      />
                      <span className="truncate font-mono text-[11px] leading-4 text-ink-muted">
                        {task.label}
                      </span>
                    </m.li>
                  );
                })}
                {queued.length === 0 && (
                  <m.li
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: DUR.slow, ease: EASE.out, delay: 0.35 }}
                    className="flex h-[30px] items-center justify-center rounded-[var(--radius-sharp)] border border-dashed border-line font-mono text-[9px] uppercase tracking-[0.08em] text-ink-subtle"
                  >
                    queue clear · polling
                  </m.li>
                )}
              </ul>
            </div>

            {/* ── agents + outcomes column ── */}
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span className={MICRO_LABEL}>agents</span>
                <span className={`${MICRO_LABEL} tnum`}>
                  {String(cfg.agents).padStart(2, "0")} online
                </span>
              </div>

              {/* agent avatars — SVG rounded-square nodes + dashoffset rings */}
              <div
                className={`grid ${
                  cfg.agents === 3 ? "grid-cols-3" : "grid-cols-2"
                } gap-2 sm:gap-3`}
              >
                {Array.from({ length: cfg.agents }, (_, a) => {
                  const ti = view.agentTask[a];
                  const busy = ti != null;
                  const held = busy ? cfg.tasks[ti] : null;
                  return (
                    <div key={a} className="flex flex-col items-center gap-1">
                      <svg
                        viewBox="0 0 72 72"
                        className={compact ? "w-10" : "w-12 sm:w-14"}
                        aria-hidden="true"
                      >
                        {/* ring track */}
                        <circle
                          cx="36"
                          cy="36"
                          r="31"
                          fill="none"
                          stroke="var(--color-line)"
                          strokeWidth="2"
                        />
                        {/* progress ring — per-frame stroke-dashoffset via ref */}
                        <circle
                          ref={(el) => {
                            ringRefs.current[a] = el;
                          }}
                          cx="36"
                          cy="36"
                          r="31"
                          fill="none"
                          stroke="var(--color-accent)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          pathLength={1}
                          strokeDasharray="1"
                          transform="rotate(-90 36 36)"
                          style={{ strokeDashoffset: 1 }}
                          className={`transition-opacity duration-200 ${
                            busy ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        {/* avatar node — thinking pulse scales this group */}
                        <g
                          ref={(el) => {
                            pulseRefs.current[a] = el;
                          }}
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "50% 50%",
                          }}
                        >
                          <rect
                            x="22"
                            y="22"
                            width="28"
                            height="28"
                            rx="7"
                            fill="var(--color-raised)"
                            stroke="var(--color-line-strong)"
                            strokeWidth="1.5"
                          />
                          {/* active-state stroke as opacity crossfade (no color anim) */}
                          <rect
                            x="22"
                            y="22"
                            width="28"
                            height="28"
                            rx="7"
                            fill="none"
                            stroke="var(--color-accent)"
                            strokeWidth="1.5"
                            className={`transition-opacity duration-200 ${
                              busy ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <AgentGlyph idx={a % 3} />
                        </g>
                      </svg>
                      <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink-subtle">
                        agt-0{a + 1}
                      </span>
                      {/* work slot — flight target for the queue card */}
                      <div className="flex h-8 w-full items-center rounded-[var(--radius-sharp)] border border-dashed border-line p-0.5">
                        {held && ti != null && (
                          <m.div
                            key={lid(ti)}
                            layoutId={lid(ti)}
                            layout="position"
                            initial={false}
                            transition={layoutT}
                            className="flex w-full min-w-0 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-line-strong bg-raised px-1.5 py-1"
                          >
                            <span className="size-1 shrink-0 rounded-full bg-accent" />
                            <span className="truncate font-mono text-[9px] leading-4 text-ink">
                              {held.label}
                            </span>
                          </m.div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* done stack + human review */}
              <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-3">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className={MICRO_LABEL}>done</span>
                    <m.span
                      key={view.doneCount}
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: DUR.fast, ease: EASE.out }}
                      className="tnum inline-block font-mono text-[11px] leading-none text-ink"
                    >
                      {view.doneCount}
                    </m.span>
                  </div>
                  <ul
                    className={`mt-1.5 flex flex-col gap-1 ${
                      compact ? "min-h-[86px]" : "min-h-[116px]"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {[...view.doneOrder].reverse().map((ti) => (
                        <m.li
                          key={lid(ti)}
                          layoutId={lid(ti)}
                          layout="position"
                          initial={false}
                          exit={{
                            opacity: 0,
                            y: -6,
                            transition: { duration: 0.2, ease: EASE.out },
                          }}
                          transition={layoutT}
                          className="flex items-center gap-2 rounded-[var(--radius-sharp)] border border-line bg-panel px-2 py-1"
                        >
                          <span className="shrink-0 font-mono text-[10px] leading-4 text-ok">
                            ✓
                          </span>
                          <span className="truncate font-mono text-[10px] leading-4 text-ink-subtle">
                            {cfg.tasks[ti].label}
                          </span>
                        </m.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-warn" />
                    <span className={MICRO_LABEL}>human review</span>
                  </div>
                  <div className="mt-1.5">
                    <AnimatePresence initial={false}>
                      {reviewIdx >= 0 && (
                        <m.div
                          key={lid(reviewIdx)}
                          layoutId={lid(reviewIdx)}
                          layout="position"
                          initial={false}
                          exit={{
                            opacity: 0,
                            y: -6,
                            transition: { duration: 0.2, ease: EASE.out },
                          }}
                          transition={layoutT}
                          className="rounded-[var(--radius-sharp)] border border-warn/60 bg-raised px-2 py-1.5"
                        >
                          <span className="block truncate font-mono text-[10px] leading-4 text-ink">
                            {cfg.tasks[reviewIdx].label}
                          </span>
                          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.08em] text-warn">
                            awaiting approval
                          </span>
                        </m.div>
                      )}
                    </AnimatePresence>
                    {reviewIdx < 0 && (
                      <div className="flex h-[46px] items-center justify-center rounded-[var(--radius-sharp)] border border-dashed border-line font-mono text-[9px] uppercase tracking-[0.08em] text-ink-subtle">
                        no exceptions
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LazyMotion>
    </AnimFrame>
  );
}
