"use client";

/**
 * Chatbot conversation demo — /services/chatbots.
 * SYNTHESIS §4 row 9: DOM chat UI; FULL transcript is server-rendered static
 * JSX (SEO) and the client enhancement replays it. Motion AnimatePresence
 * bubbles (y+fade), CSS typing-dots indicator, typewriter via motion-value
 * char count (~35 chars/s), quick-reply chips stagger in, one inline action
 * card with an ok-green tick, then a crossfade reset loop.
 *
 * Layout trick: the static transcript is ALWAYS in the DOM (SEO + acts as a
 * height sizer so the panel never jumps); the replay renders in an absolute
 * overlay on top while the static layer is visibility:hidden.
 *
 * Reduced motion / pre-JS / pre-scroll: static full transcript, no replay.
 */

import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  m,
  useMotionValue,
  useTransform,
} from "motion/react";
import { AnimFrame } from "@/components/animations/shared";
import { DUR, EASE } from "@/components/motion/tokens";
import { useInViewOnce, useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

/* ─── transcript (single source of truth for static + replay) ────────────── */

const T = {
  v1: "Do you build WhatsApp order bots?",
  b1: "Yes — n8n plus the WhatsApp Business API. The bot reads your catalog, takes the order, and writes it straight to your CRM.",
  v2: "What would that cost?",
  b2: "$2–6k is the typical band for a single build. What budget range are you working with?",
  chips: ["Under $3k", "$3–10k", "Just exploring"],
  cardEyebrow: "action · executed",
  cardTitle: "Order #8412 refunded",
  cardMeta: "22s end-to-end",
} as const;

const ARIA_LABEL =
  "Chat conversation demo: a visitor asks whether we build WhatsApp order bots; " +
  "the ZS assistant names the stack (n8n plus the WhatsApp Business API), quotes " +
  "the typical $2–6k band for a single build and asks a qualifying budget question; " +
  "quick-reply options appear (Under $3k, $3–10k, Just exploring), then a " +
  "proof-of-capability action card shows Order #8412 refunded in 22 seconds end-to-end.";

/* ─── replay timeline (deterministic, module-scope) ──────────────────────── */

/** typewriter speed — chars per second (spec: ~35) */
const CPS = 35;
const typeMs = (t: string) => Math.round((t.length / CPS) * 1000);

const PH = {
  RESET: 0, // empty beat after crossfade
  V1: 1, // visitor question 1 enters
  DOTS1: 2, // bot bubble enters showing typing dots
  B1: 3, // dots → typewriter streams bot answer 1
  V2: 4, // visitor question 2 enters
  DOTS2: 5, // typing dots again
  B2: 6, // typewriter streams bot answer 2
  CHIPS: 7, // quick-reply chips stagger in
  CARD: 8, // action card + ok tick
  HOLD: 9, // repeatDelay hold on the completed transcript
  FADE: 10, // crossfade out → cycle++ → RESET
} as const;

/** dwell per phase (ms) before advancing */
const PHASE_MS: Record<number, number> = {
  [PH.RESET]: 450,
  [PH.V1]: 800,
  [PH.DOTS1]: 950,
  [PH.B1]: typeMs(T.b1) + 600,
  [PH.V2]: 800,
  [PH.DOTS2]: 950,
  [PH.B2]: typeMs(T.b2) + 600,
  [PH.CHIPS]: 800,
  [PH.CARD]: 650,
  [PH.HOLD]: 1800, // loop repeatDelay (law: 1.5–2s)
  [PH.FADE]: 420,
};

/* scoped keyframes — transform/opacity only */
const KEYFRAMES = `
@keyframes zst-chat-dot {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-3px); opacity: 1; }
}
@keyframes zst-chat-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
`;

/* ─── typewriter: char-count motion value, never per-char DOM nodes ──────── */

function TypeText({
  text,
  play,
  caret,
}: {
  text: string;
  play: boolean;
  caret: boolean;
}) {
  const count = useMotionValue(0);
  const shown = useTransform(count, (v: number) => text.slice(0, Math.round(v)));

  useEffect(() => {
    if (!play) {
      count.set(0);
      return;
    }
    const controls = animate(count, text.length, {
      duration: text.length / CPS,
      ease: "linear",
    });
    return () => controls.stop();
  }, [play, text, count]);

  return (
    <>
      <m.span>{shown}</m.span>
      {caret && (
        <span
          aria-hidden
          className="rm-stop ml-[3px] inline-block h-[0.9em] w-[0.4em] translate-y-[0.12em] bg-accent"
          style={{ animation: "zst-chat-blink 1.1s steps(1, end) infinite" }}
        />
      )}
    </>
  );
}

/* ─── typing dots ⇄ streamed text inside the bot bubble ──────────────────── */

function BotBody({
  text,
  typing,
  playing,
  caret,
}: {
  text: string;
  typing: boolean;
  playing: boolean;
  caret: boolean;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {typing ? (
        <m.span
          key="dots"
          className="flex h-[1.55em] items-center gap-1"
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="rm-stop size-1.5 rounded-full bg-ink-muted"
              style={{
                animation: "zst-chat-dot 0.9s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </m.span>
      ) : (
        <m.span
          key="text"
          className="block min-h-[1.55em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DUR.fast }}
        >
          <TypeText text={text} play={playing} caret={caret} />
        </m.span>
      )}
    </AnimatePresence>
  );
}

/* ─── chat bubble (shared by static + replay so layouts match exactly) ───── */

function Bubble({
  side,
  label,
  anim,
  compact,
  children,
}: {
  side: "visitor" | "bot";
  label: string;
  anim: boolean;
  compact: boolean;
  children: ReactNode;
}) {
  const cls = `flex flex-col ${
    side === "visitor" ? "items-end self-end" : "items-start self-start"
  } ${compact ? "max-w-[88%]" : "max-w-[78%]"}`;
  const box =
    side === "visitor"
      ? "rounded-[var(--radius-panel)] rounded-br-[var(--radius-sharp)] border border-line-strong bg-raised"
      : "rounded-[var(--radius-panel)] rounded-bl-[var(--radius-sharp)] border border-line bg-surface";
  const inner = (
    <>
      <span className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
        {side === "bot" && <span className="size-1 bg-accent" />}
        {label}
      </span>
      <div
        className={`${box} ${
          compact ? "px-3 py-2 text-[13px]" : "px-3.5 py-2.5 text-sm"
        } leading-[1.55] text-ink`}
      >
        {children}
      </div>
    </>
  );
  if (!anim) return <div className={cls}>{inner}</div>;
  return (
    <m.div
      className={cls}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.slow, ease: EASE.out }}
    >
      {inner}
    </m.div>
  );
}

/* ─── quick-reply chips ──────────────────────────────────────────────────── */

function Chips({ anim, compact }: { anim: boolean; compact: boolean }) {
  const chipCls = `rounded-[var(--radius-sharp)] border border-line-strong bg-raised font-mono text-ink-muted ${
    compact ? "px-2 py-1 text-[10px]" : "px-2.5 py-1 text-[11px]"
  }`;
  return (
    <div className="flex flex-wrap justify-end gap-2 self-end">
      {T.chips.map((c, i) =>
        anim ? (
          <m.span
            key={c}
            className={chipCls}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE.out, delay: i * 0.05 }}
          >
            {c}
          </m.span>
        ) : (
          <span key={c} className={chipCls}>
            {c}
          </span>
        ),
      )}
    </div>
  );
}

/* ─── ok tick badge (scale-pop + self-drawing tick, pathLength recipe) ───── */

const TICK_D = "M4.2 8.6 6.9 11.2 11.8 5.2";

function TickBadge({ anim }: { anim: boolean }) {
  const badgeCls =
    "grid size-5 shrink-0 place-items-center rounded-full border border-ok/40 bg-ok/10";
  if (!anim) {
    return (
      <span className={badgeCls}>
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
          <path
            d={TICK_D}
            stroke="var(--color-ok)"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  return (
    <m.span
      className={badgeCls}
      initial={{ scale: 0 }}
      animate={{ scale: [0, 1.15, 1] }}
      transition={{ duration: 0.25, ease: EASE.out, delay: 0.1 }}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
        <m.path
          d={TICK_D}
          pathLength={1}
          strokeDasharray="1"
          stroke="var(--color-ok)"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ strokeDashoffset: 1 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 0.3, delay: 0.3, ease: EASE.out }}
        />
      </svg>
    </m.span>
  );
}

/* ─── inline capability-proof action card ────────────────────────────────── */

function ActionCard({ anim, compact }: { anim: boolean; compact: boolean }) {
  const cls = `flex flex-col self-start rounded-[var(--radius-panel)] border border-line-strong bg-raised ${
    compact ? "max-w-[88%] px-3 py-2.5" : "max-w-[78%] px-3.5 py-3"
  }`;
  const inner = (
    <>
      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ok">
        {T.cardEyebrow}
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <TickBadge anim={anim} />
        <span
          className={`${compact ? "text-[13px]" : "text-sm"} font-medium text-ink`}
        >
          {T.cardTitle}
        </span>
      </span>
      <span className="tnum mt-1 font-mono text-[11px] text-ink-subtle">
        {T.cardMeta}
      </span>
    </>
  );
  if (!anim) return <div className={cls}>{inner}</div>;
  return (
    <m.div
      className={cls}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.slow, ease: EASE.out }}
    >
      {inner}
    </m.div>
  );
}

/* ─── the thread — phase === null renders the completed static transcript ── */

function Thread({ phase, compact }: { phase: number | null; compact: boolean }) {
  const isStatic = phase === null;
  const p = phase ?? Number.POSITIVE_INFINITY;
  return (
    <div className={`flex flex-col ${compact ? "gap-3" : "gap-4"}`}>
      <AnimatePresence initial={false}>
        {p >= PH.V1 && (
          <Bubble key="v1" side="visitor" label="visitor" anim={!isStatic} compact={compact}>
            {T.v1}
          </Bubble>
        )}
        {p >= PH.DOTS1 && (
          <Bubble key="b1" side="bot" label="zs assistant" anim={!isStatic} compact={compact}>
            {isStatic ? (
              T.b1
            ) : (
              <BotBody
                text={T.b1}
                typing={p === PH.DOTS1}
                playing={p >= PH.B1}
                caret={p === PH.B1}
              />
            )}
          </Bubble>
        )}
        {p >= PH.V2 && (
          <Bubble key="v2" side="visitor" label="visitor" anim={!isStatic} compact={compact}>
            {T.v2}
          </Bubble>
        )}
        {p >= PH.DOTS2 && (
          <Bubble key="b2" side="bot" label="zs assistant" anim={!isStatic} compact={compact}>
            {isStatic ? (
              T.b2
            ) : (
              <BotBody
                text={T.b2}
                typing={p === PH.DOTS2}
                playing={p >= PH.B2}
                caret={p === PH.B2}
              />
            )}
          </Bubble>
        )}
        {p >= PH.CHIPS && <Chips key="chips" anim={!isStatic} compact={compact} />}
        {p >= PH.CARD && <ActionCard key="card" anim={!isStatic} compact={compact} />}
      </AnimatePresence>
    </div>
  );
}

/* ─── default export ─────────────────────────────────────────────────────── */

export interface ChatbotDemoProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function ChatbotDemo({
  className = "",
  variant = "full",
}: ChatbotDemoProps) {
  const compact = variant === "compact";
  const reduced = useReducedMotionSafe();
  // IO + document.hidden gating (pause the loop when offscreen/background)
  const [hostRef, active] = useIsActive<HTMLDivElement>();
  // play-once latch: replay arms the first time the demo scrolls into view
  const [onceRef, inViewOnce] = useInViewOnce<HTMLDivElement>();
  const [phase, setPhase] = useState<number>(PH.RESET);
  const [cycle, setCycle] = useState(0);

  const replay = inViewOnce && !reduced;

  // phase machine — deterministic setTimeout chain, paused while inactive
  useEffect(() => {
    if (!replay || !active) return;
    const t = window.setTimeout(() => {
      if (phase === PH.FADE) {
        setCycle((c) => c + 1);
        setPhase(PH.RESET);
      } else {
        setPhase((prev) => prev + 1);
      }
    }, PHASE_MS[phase] ?? 800);
    return () => window.clearTimeout(t);
  }, [replay, active, phase, cycle]);

  const pad = compact ? "p-4" : "p-5";

  return (
    <AnimFrame
      label={ARIA_LABEL}
      title="chatbot · zs-assistant.live"
      className={className}
    >
      <div ref={hostRef}>
        <div ref={onceRef} className={`relative overflow-hidden ${pad}`}>
          {/* SEO layer: full transcript, always in the DOM; doubles as the
              height sizer so the panel never resizes during the replay */}
          <div className={replay ? "invisible" : undefined}>
            <Thread phase={null} compact={compact} />
          </div>
          {/* client replay overlay — remounts each cycle for the reset */}
          {replay && (
            <m.div
              key={cycle}
              className={`absolute inset-0 ${pad}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === PH.FADE ? 0 : 1 }}
              transition={{ duration: 0.4, ease: EASE.inOut }}
            >
              <Thread phase={phase} compact={compact} />
            </m.div>
          )}
        </div>
        {/* input-bar chrome (decorative — the frame is aria-hidden) */}
        <div
          className={`hairline-t flex items-center gap-3 ${
            compact ? "px-4 py-2.5" : "px-5 py-3"
          }`}
        >
          <span
            className={`flex-1 truncate ${compact ? "text-[13px]" : "text-sm"} text-ink-subtle`}
          >
            Type a message…
          </span>
          <span className="grid size-6 shrink-0 place-items-center rounded-[var(--radius-sharp)] border border-line-strong font-mono text-xs text-accent">
            →
          </span>
        </div>
      </div>
      <style>{KEYFRAMES}</style>
    </AnimFrame>
  );
}
