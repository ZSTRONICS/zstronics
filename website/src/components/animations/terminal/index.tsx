"use client";

/**
 * Terminal typing motif — SYNTHESIS §4 row 10 (supporting motif for
 * /services/devops, /services/custom-software, agent-flavored sections).
 *
 * DOM terminal chrome (traffic-light dots in line/line-strong — never mac
 * colors), mono 13px body on bg-panel. 40ms/char typing driven by a single
 * rAF state machine (per-frame state in refs, React setState only on discrete
 * stage transitions), steps(1) blinking block cursor, output blocks appear
 * instantly after a 300ms "enter" pause, braille spinner (seeded start frame)
 * before multi-line outputs. Loops the script, holds 2s, clears, restarts.
 * Reduced motion: the full transcript printed static.
 *
 * Generic infra/agent flavor only — no OpenClaw branding or mascot (legal law).
 */

import { useEffect, useRef, useState } from "react";
import { AnimFrame, seeded } from "@/components/animations/shared";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

export interface TerminalLine {
  /** command typed after the `$ ` prompt (do not include the prompt) */
  cmd: string;
  /** output lines — appear instantly as a block; >1 line earns a spinner */
  out: string[];
}

export interface TerminalProps {
  lines?: TerminalLine[];
  className?: string;
  /** compact = mobile-tuned: 2 script lines, 12px body, tighter padding */
  variant?: "full" | "compact";
}

/* ─── timing (animation law: 40ms/char, 300ms enter pause, ~0.6s steps,
       2s repeatDelay-equivalent hold) ─────────────────────────────────── */
const CHAR_MS = 40;
const ENTER_PAUSE_MS = 300;
const SPIN_FRAME_MS = 80;
const SPIN_MS = 900;
const DWELL_MS = 600;
const HOLD_MS = 2000;
const MAX_DT_MS = 100;

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;

/** deterministic spinner start frame per script line (seeded, never random) */
function spinSeed(lineIndex: number): number {
  return Math.floor(seeded(lineIndex + 1) * SPINNER.length) % SPINNER.length;
}

/* generic infra/agent script — tool names in plain text are fine, no mascots */
const DEFAULT_SCRIPT: TerminalLine[] = [
  {
    cmd: "deploy --stack n8n+caddy",
    out: [
      "pulling n8n-runtime:1.94 ........ done 8s",
      "caddy reload — 2 routes, tls ok",
      "✓ stack live on edge-01",
    ],
  },
  {
    cmd: "agents status",
    out: ["3 agents active · queue empty · uptime 41d"],
  },
  {
    cmd: "backup verify --latest",
    out: [
      "snapshot 02:00 utc — 1.2 gb, checksum ok",
      "✓ restore test passed in 44s",
    ],
  },
];

type Stage = "typing" | "spin" | "dwell" | "hold";

interface Snap {
  line: number;
  stage: Stage;
}

/* ─── presentational bits ────────────────────────────────────────────── */

function Cursor({ blink }: { blink: boolean }) {
  return (
    <span
      className="rm-stop inline-block h-[1.1em] w-[0.55em] bg-accent align-text-bottom"
      style={
        blink ? { animation: "zst-term-blink 1s steps(1) infinite" } : undefined
      }
    />
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-ink">
      <span className="text-accent">$ </span>
      {children}
    </div>
  );
}

function OutBlock({ line }: { line: TerminalLine }) {
  return (
    <>
      {line.out.map((o, k) => (
        <div key={k} className={o.startsWith("✓") ? "text-ok" : undefined}>
          {o}
        </div>
      ))}
    </>
  );
}

/* ─── component ──────────────────────────────────────────────────────── */

export default function Terminal({
  lines,
  className = "",
  variant = "full",
}: TerminalProps) {
  const reduced = useReducedMotionSafe();
  const [rootRef, active] = useIsActive<HTMLDivElement>();

  const base = lines && lines.length > 0 ? lines : DEFAULT_SCRIPT;
  const script = variant === "compact" ? base.slice(0, 2) : base;
  /* stable content key so inline-array props don't restart the machine */
  const scriptKey = script
    .map((l) => `${l.cmd}::${l.out.join("||")}`)
    .join("##");

  const [snap, setSnap] = useState<Snap>({ line: 0, stage: "typing" });

  const machineRef = useRef<{ line: number; stage: Stage; t: number }>({
    line: 0,
    stage: "typing",
    t: 0,
  });
  const keyRef = useRef<string | null>(null);
  const rafRef = useRef(0);
  const cmdSpanRef = useRef<HTMLSpanElement | null>(null);
  const spinSpanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduced || !active || script.length === 0) return;

    const m = machineRef.current;
    if (keyRef.current !== scriptKey || m.line >= script.length) {
      keyRef.current = scriptKey;
      m.line = 0;
      m.stage = "typing";
      m.t = 0;
      setSnap({ line: 0, stage: "typing" });
    }

    let last = -1;

    const tick = (ts: number) => {
      rafRef.current = requestAnimationFrame(tick);
      if (last < 0) {
        last = ts;
        return;
      }
      const dt = Math.min(ts - last, MAX_DT_MS);
      last = ts;
      m.t += dt;

      const cur = script[m.line];
      if (!cur) return;

      const go = (stage: Stage, line = m.line) => {
        m.line = line;
        m.stage = stage;
        m.t = 0;
        setSnap({ line, stage });
      };

      if (m.stage === "typing") {
        const chars = Math.min(cur.cmd.length, Math.floor(m.t / CHAR_MS));
        const span = cmdSpanRef.current;
        if (span) {
          /* single text node sliced per frame — never per-char DOM nodes */
          const next = cur.cmd.slice(0, chars);
          if (span.textContent !== next) span.textContent = next;
        }
        if (m.t >= cur.cmd.length * CHAR_MS + ENTER_PAUSE_MS) {
          go(cur.out.length > 1 ? "spin" : "dwell");
        }
      } else if (m.stage === "spin") {
        const span = spinSpanRef.current;
        if (span) {
          const frame =
            SPINNER[
              (spinSeed(m.line) + Math.floor(m.t / SPIN_FRAME_MS)) %
                SPINNER.length
            ];
          if (span.textContent !== frame) span.textContent = frame;
        }
        if (m.t >= SPIN_MS) go("dwell");
      } else if (m.stage === "dwell") {
        if (m.t >= DWELL_MS) {
          if (m.line < script.length - 1) go("typing", m.line + 1);
          else go("hold");
        }
      } else if (m.t >= HOLD_MS) {
        /* hold 2s at full transcript, then clear and restart the loop */
        go("typing", 0);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
    // script content is captured by scriptKey; identity churn is harmless
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduced, scriptKey]);

  /* reserve final-transcript height so the loop clear never shifts layout */
  const totalRows = script.reduce((n, l) => n + 1 + l.out.length, 0) + 1;
  const compact = variant === "compact";
  const bodyPad = compact ? "1.5rem" : "2rem";
  const bodyCls = `${
    compact ? "px-3 py-3 text-xs" : "px-4 py-4 text-[13px]"
  } font-mono leading-[1.7] whitespace-pre-wrap text-ink-muted`;

  const cur = script[snap.line];
  const label = `Terminal session showing automation commands executing: ${script
    .map((l) => l.cmd)
    .join("; ")}.`;

  return (
    <div ref={rootRef} className={className}>
      <style>{`@keyframes zst-term-blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      <AnimFrame
        label={label}
        title="term · zst@edge-01"
        className="terminal-chrome"
      >
        {/* traffic-light dots — token grays, never mac red/yellow/green */}
        <div className="hairline-b flex items-center gap-1.5 px-4 py-2.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="mono-label ml-auto text-ink-subtle">
            bash · utf-8
          </span>
        </div>

        <div
          className={bodyCls}
          style={{ minHeight: `calc(${(totalRows * 1.7).toFixed(2)}em + ${bodyPad})` }}
        >
          {reduced ? (
            /* reduced motion = full script printed static, idle prompt ready */
            <>
              {script.map((l, j) => (
                <div key={j}>
                  <Prompt>{l.cmd}</Prompt>
                  <OutBlock line={l} />
                </div>
              ))}
              <Prompt>
                <Cursor blink={false} />
              </Prompt>
            </>
          ) : (
            <>
              {script.slice(0, snap.line).map((l, j) => (
                <div key={j}>
                  <Prompt>{l.cmd}</Prompt>
                  <OutBlock line={l} />
                </div>
              ))}
              {cur && (
                <div>
                  <Prompt>
                    {snap.stage === "typing" ? (
                      <>
                        <span ref={cmdSpanRef} />
                        <Cursor blink />
                      </>
                    ) : (
                      cur.cmd
                    )}
                  </Prompt>
                  {snap.stage === "spin" && (
                    <div>
                      <span ref={spinSpanRef} className="text-accent">
                        {SPINNER[spinSeed(snap.line)]}
                      </span>
                      <span className="text-ink-subtle"> running…</span>
                    </div>
                  )}
                  {(snap.stage === "dwell" || snap.stage === "hold") && (
                    <OutBlock line={cur} />
                  )}
                </div>
              )}
              {snap.stage === "hold" && (
                <Prompt>
                  <Cursor blink />
                </Prompt>
              )}
            </>
          )}
        </div>
      </AnimFrame>
    </div>
  );
}
