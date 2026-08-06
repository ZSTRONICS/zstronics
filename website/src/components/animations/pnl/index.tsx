"use client";

/**
 * P&L reconciliation demo — SYNTHESIS §4 row 8 (/services/finance-automation).
 * DOM ledger table, tabular-nums, GSAP master timeline: staggered row fade-in,
 * accent highlight bar sweeping row by row, deltas resolving to green 0.00
 * ticks, two amber mismatches re-ticking to corrected values, "-$1,240 found"
 * badge pop, Net spring count-up + underline draw. Plays ONCE in view with a
 * replay affordance — no loop. Reduced motion: completed reconciled state.
 */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimFrame } from "@/components/animations/shared";
import { useInViewOnce, useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { DUR, easeGsap, STAGGER } from "@/components/motion/tokens";

gsap.registerPlugin(useGSAP);

/* ─── ledger content (hand-authored, deterministic — no randomness) ──────── */

interface LedgerRow {
  key: string;
  label: string;
  /** ground truth from the bank feed */
  bank: number;
  /** what the books said before reconciliation (≠ bank on mismatch rows) */
  booksStart: number;
  mismatch: boolean;
}

const FULL_ROWS: LedgerRow[] = [
  { key: "revenue", label: "Revenue", bank: 84120, booksStart: 84120, mismatch: false },
  { key: "cogs", label: "COGS", bank: -23410, booksStart: -23410, mismatch: false },
  { key: "payroll", label: "Payroll", bank: -18650, booksStart: -18650, mismatch: false },
  { key: "software", label: "Software", bank: -4890, booksStart: -3650, mismatch: true },
  { key: "marketing", label: "Marketing", bank: -6200, booksStart: -6020, mismatch: true },
  { key: "ops", label: "Ops", bank: -2340, booksStart: -2340, mismatch: false },
];

/** mobile-tuned: fewer line items, both mismatch rows kept */
const COMPACT_ROWS: LedgerRow[] = [
  { key: "revenue", label: "Revenue", bank: 84120, booksStart: 84120, mismatch: false },
  { key: "cogs", label: "COGS", bank: -23410, booksStart: -23410, mismatch: false },
  { key: "software", label: "Software", bank: -4890, booksStart: -3650, mismatch: true },
  { key: "marketing", label: "Marketing", bank: -6200, booksStart: -6020, mismatch: true },
];

const nf = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const fmt = (v: number) => nf.format(Object.is(v, -0) ? 0 : v);

type Tone = "idle" | "ok" | "warn";
const TONE_CLASSES = ["text-ink-subtle", "text-ok", "text-warn"];
function setTone(el: HTMLElement, tone: Tone) {
  el.classList.remove(...TONE_CLASSES);
  el.classList.add(
    tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : "text-ink-subtle",
  );
}

/* ─── component ──────────────────────────────────────────────────────────── */

export interface PnlReconciliationProps {
  className?: string;
  variant?: "full" | "compact";
}

export default function PnlReconciliation({
  className = "",
  variant = "full",
}: PnlReconciliationProps) {
  const reduced = useReducedMotionSafe();
  const [ioRef, inView] = useInViewOnce<HTMLDivElement>();
  const [activeRef, isActive] = useIsActive<HTMLDivElement>();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const resetRef = useRef<(() => void) | null>(null);
  const startedRef = useRef(false);
  const pausedByVisRef = useRef(false);
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");

  const isCompact = variant === "compact";
  const rows = isCompact ? COMPACT_ROWS : FULL_ROWS;
  const netTotal = rows.reduce((s, r) => s + r.bank, 0);

  /* attach IO refs + GSAP scope to the same root */
  const setRootEl = (el: HTMLDivElement | null) => {
    rootRef.current = el;
    ioRef.current = el;
    activeRef.current = el;
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const rowEls = Array.from(root.querySelectorAll<HTMLElement>(".r-row"));
      const bar = root.querySelector<HTMLElement>(".r-bar");
      const badge = root.querySelector<HTMLElement>(".r-badge");
      if (rowEls.length !== rows.length + 1 || !bar || !badge) return;

      const bodyEls = rowEls.slice(0, rows.length);
      const netEl = rowEls[rowEls.length - 1];
      const underline = netEl.querySelector<HTMLElement>(".r-underline");
      if (!underline) return;

      const cells = bodyEls.map((el, i) => ({
        el,
        row: rows[i],
        books: el.querySelector<HTMLElement>(".r-books"),
        deltaNum: el.querySelector<HTMLElement>(".r-delta-num"),
        tick: el.querySelector<HTMLElement>(".r-tick"),
        flash: el.querySelector<HTMLElement>(".r-flash"),
      }));
      const net = {
        bank: netEl.querySelector<HTMLElement>(".r-bank"),
        books: netEl.querySelector<HTMLElement>(".r-books"),
        deltaNum: netEl.querySelector<HTMLElement>(".r-delta-num"),
        tick: netEl.querySelector<HTMLElement>(".r-tick"),
      };
      if (
        cells.some((c) => !c.books || !c.deltaNum || !c.tick) ||
        !net.bank || !net.books || !net.deltaNum || !net.tick
      ) {
        return;
      }

      /* reduced motion = completed static state (JSX already renders it;
         this also repairs state if the preference flips mid-flight) */
      if (reduced) {
        gsap.set([...rowEls, bar, badge, underline], { clearProps: "all" });
        cells.forEach((c) => {
          gsap.set(c.tick as HTMLElement, { clearProps: "all" });
          if (c.flash) gsap.set(c.flash, { clearProps: "all" });
          (c.books as HTMLElement).textContent = fmt(c.row.bank);
          (c.deltaNum as HTMLElement).textContent = fmt(0);
          setTone(c.deltaNum as HTMLElement, "ok");
        });
        gsap.set(net.tick, { clearProps: "all" });
        net.bank.textContent = fmt(netTotal);
        net.books.textContent = fmt(netTotal);
        net.deltaNum.textContent = fmt(0);
        setTone(net.deltaNum, "ok");
        return;
      }

      startedRef.current = false;

      /* pre-play state; also the replay reset (restart() re-records nothing —
         all tweens replay from the start values captured on first run, which
         this function restores for the .call()-mutated text/classes) */
      const resetVisuals = () => {
        gsap.set(rowEls, { opacity: 0, y: 8 });
        gsap.set(bar, {
          opacity: 0,
          height: bodyEls[0].offsetHeight,
          y: bodyEls[0].offsetTop,
        });
        gsap.set(badge, { opacity: 0, scale: 0.94, y: 4 });
        gsap.set(underline, { scaleX: 0 });
        cells.forEach((c) => {
          gsap.set(c.tick as HTMLElement, { scale: 0 });
          if (c.flash) gsap.set(c.flash, { opacity: 0 });
          (c.books as HTMLElement).textContent = fmt(c.row.booksStart);
          (c.deltaNum as HTMLElement).textContent = "—";
          setTone(c.deltaNum as HTMLElement, "idle");
        });
        gsap.set(net.tick as HTMLElement, { scale: 0 });
        net.bank!.textContent = "—";
        net.books!.textContent = "—";
        net.deltaNum!.textContent = "—";
        setTone(net.deltaNum as HTMLElement, "idle");
      };
      resetRef.current = resetVisuals;
      resetVisuals();

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: easeGsap.out },
        onComplete: () => setPhase("done"),
      });

      /* 1 — rows stagger in, sweep bar appears on row 1 */
      tl.to(rowEls, { opacity: 1, y: 0, duration: 0.4, stagger: STAGGER });
      tl.to(bar, { opacity: 1, duration: DUR.base }, "-=0.15");

      /* 2 — row-by-row reconciliation sweep (~0.6s per matched step) */
      cells.forEach((c) => {
        const deltaEl = c.deltaNum as HTMLElement;
        const booksEl = c.books as HTMLElement;
        tl.to(bar, { y: c.el.offsetTop, duration: 0.25, ease: easeGsap.inOut });

        if (!c.row.mismatch) {
          tl.call(
            () => {
              deltaEl.textContent = fmt(0);
              setTone(deltaEl, "ok");
            },
            undefined,
            "+=0.05",
          );
          tl.to(c.tick, { scale: 1.15, duration: 0.15 }).to(c.tick, {
            scale: 1,
            duration: 0.1,
          });
        } else {
          /* amber mismatch flash → books re-tick to corrected value → green */
          const startDelta = c.row.bank - c.row.booksStart;
          tl.call(
            () => {
              deltaEl.textContent = fmt(startDelta);
              setTone(deltaEl, "warn");
            },
            undefined,
            "+=0.05",
          );
          if (c.flash) {
            tl.fromTo(
              c.flash,
              { opacity: 0 },
              { opacity: 1, duration: 0.12, repeat: 3, yoyo: true, ease: "none" },
            );
          }
          const proxy = { v: c.row.booksStart };
          tl.to(proxy, {
            v: c.row.bank,
            duration: DUR.demo,
            delay: 0.15,
            ease: easeGsap.inOut,
            onUpdate: () => {
              booksEl.textContent = fmt(proxy.v);
              const d = c.row.bank - proxy.v;
              deltaEl.textContent = fmt(Math.abs(d) < 0.005 ? 0 : d);
            },
          });
          tl.call(() => {
            booksEl.textContent = fmt(c.row.bank);
            deltaEl.textContent = fmt(0);
            setTone(deltaEl, "ok");
          });
          tl.to(c.tick, { scale: 1.15, duration: 0.15 }).to(c.tick, {
            scale: 1,
            duration: 0.1,
          });
        }

        /* 3 — delta badge pops right after the Software correction */
        if (c.row.key === "software") {
          tl.to(
            badge,
            { opacity: 1, scale: 1, y: 0, duration: DUR.slow, ease: "back.out(2)" },
            "-=0.05",
          );
        }
      });

      /* 4 — Net settles last: spring count-up, tick, underline draw */
      tl.to(bar, { y: netEl.offsetTop, duration: 0.25, ease: easeGsap.inOut }, "+=0.1");
      const netProxy = { v: 0 };
      tl.to(
        netProxy,
        {
          v: netTotal,
          duration: 0.9,
          ease: "back.out(1.2)",
          onUpdate: () => {
            net.bank!.textContent = fmt(netProxy.v);
            net.books!.textContent = fmt(netProxy.v);
          },
        },
        "+=0.05",
      );
      tl.call(() => {
        net.bank!.textContent = fmt(netTotal);
        net.books!.textContent = fmt(netTotal);
        net.deltaNum!.textContent = fmt(0);
        setTone(net.deltaNum as HTMLElement, "ok");
      });
      tl.to(net.tick, { scale: 1.15, duration: 0.15 }).to(net.tick, {
        scale: 1,
        duration: 0.1,
      });
      tl.to(underline, { scaleX: 1, duration: 0.4 }, "-=0.1");
      tl.to(bar, { opacity: 0, duration: 0.25 }, "-=0.3");

      tlRef.current = tl;
      return () => {
        tlRef.current = null;
        resetRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [reduced, variant] },
  );

  /* play ONCE when scrolled into view (threshold 0.35) */
  useEffect(() => {
    if (!inView || reduced || startedRef.current) return;
    const tl = tlRef.current;
    if (!tl) return;
    startedRef.current = true;
    setPhase("playing");
    tl.play(0);
  }, [inView, reduced, variant]);

  /* pause mid-run when scrolled away / tab hidden, resume on return */
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!isActive && tl.isActive()) {
      pausedByVisRef.current = true;
      tl.pause();
    } else if (isActive && pausedByVisRef.current) {
      pausedByVisRef.current = false;
      tl.play();
    }
  }, [isActive]);

  const onReplay = () => {
    const tl = tlRef.current;
    if (!tl || phase !== "done") return;
    resetRef.current?.();
    setPhase("playing");
    tl.restart();
  };

  /* ── class recipes (variant-tuned) ── */
  const cols = isCompact
    ? "grid-cols-[0.9fr_1fr_1fr_1fr]"
    : "grid-cols-[1.1fr_1fr_1fr_1.1fr]";
  const gapX = isCompact ? "gap-x-2" : "gap-x-3";
  const padX = isCompact ? "px-3" : "px-4";
  const rowPad = isCompact ? "py-1.5" : "py-2";
  const numSize = isCompact ? "text-[11px] leading-4" : "text-[13px] leading-5";
  const numCls = "font-mono tnum text-right";
  const labelCls = `font-mono uppercase tracking-[0.08em] ${
    isCompact ? "text-[10px]" : "text-[11px]"
  }`;
  const hdrCls = `font-mono uppercase tracking-[0.08em] text-ink-subtle ${
    isCompact ? "text-[9px]" : "text-[10px]"
  }`;
  const badgeTextCls = `font-mono uppercase tracking-[0.08em] ${
    isCompact ? "text-[10px]" : "text-[11px]"
  }`;

  const ariaLabel = `Profit and loss reconciliation demo: a ledger compares bank feed and books line by line; a $1,240 discrepancy in Software spend is found and corrected automatically; every delta settles at zero and net lands at $${fmt(netTotal)}.`;

  return (
    <div ref={setRootEl} className={className}>
      <AnimFrame label={ariaLabel} title="ledger · pnl-recon-jul.csv" tone="surface">
        <div className={isCompact ? "pb-3" : "pb-4"}>
          <div className="r-table isolate relative">
            {/* accent sweep bar (behind row text) */}
            <div
              className="r-bar pointer-events-none absolute inset-x-0 top-0 -z-10 rounded-[var(--radius-sharp)] border-l-2 border-accent bg-accent/10 opacity-0"
            />

            {/* column headers */}
            <div className={`hairline-b grid ${cols} ${gapX} ${padX} pb-1.5 pt-2.5`}>
              <span className={hdrCls}>{isCompact ? "item" : "line item"}</span>
              <span className={`${hdrCls} text-right`}>
                {isCompact ? "bank" : "bank feed"}
              </span>
              <span className={`${hdrCls} text-right`}>books</span>
              <span className={`${hdrCls} text-right`}>{isCompact ? "Δ" : "delta"}</span>
            </div>

            {/* line items — JSX renders the COMPLETED reconciled state
                (reduced-motion / no-JS first paint); GSAP resets then plays */}
            {rows.map((row) => (
              <div
                key={row.key}
                className={`r-row grid ${cols} ${gapX} ${padX} ${rowPad} items-center ${numSize}`}
              >
                <span className={`${labelCls} text-ink-muted`}>{row.label}</span>
                <span className={`${numCls} text-ink-muted`}>{fmt(row.bank)}</span>
                <span className={`r-books ${numCls} text-ink-muted`}>
                  {fmt(row.bank)}
                </span>
                <span className="relative flex items-center justify-end gap-1.5">
                  {row.mismatch && (
                    <span className="r-flash pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 rounded-[var(--radius-sharp)] bg-warn/15 opacity-0" />
                  )}
                  <span className={`r-delta-num ${numCls} text-ok`}>{fmt(0)}</span>
                  <span className="r-tick inline-block font-mono text-ok">✓</span>
                </span>
              </div>
            ))}

            {/* Net — settles last, accent underline draws in */}
            <div
              className={`r-row relative grid ${cols} ${gapX} ${padX} ${rowPad} items-center border-t border-line-strong ${numSize} font-medium`}
            >
              <span className="r-underline pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent" />
              <span className={`${labelCls} text-ink`}>Net</span>
              <span className={`r-bank ${numCls} text-ink`}>{fmt(netTotal)}</span>
              <span className={`r-books ${numCls} text-ink`}>{fmt(netTotal)}</span>
              <span className="relative flex items-center justify-end gap-1.5">
                <span className={`r-delta-num ${numCls} text-ok`}>{fmt(0)}</span>
                <span className="r-tick inline-block font-mono text-ok">✓</span>
              </span>
            </div>
          </div>

          {/* finding badge */}
          <div className={`flex ${padX} ${isCompact ? "pt-2.5" : "pt-3"}`}>
            <span className="r-badge inline-flex items-center gap-2 rounded-[var(--radius-sharp)] border border-line-strong border-l-2 border-l-accent bg-raised px-2.5 py-1.5">
              <span className={`${badgeTextCls} text-accent`}>▸</span>
              <span className={`${badgeTextCls} tnum text-ink`}>
                -$1,240 found in Software spend
              </span>
            </span>
          </div>
        </div>
      </AnimFrame>

      {/* replay — real button, outside the role="img" figure so it stays in
          the accessibility tree; hidden for reduced-motion users */}
      {!reduced && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={onReplay}
            disabled={phase !== "done"}
            aria-label="Replay the reconciliation demo"
            className="mono-label cursor-pointer rounded-[var(--radius-sharp)] border border-line px-2.5 py-1.5 text-ink-muted transition-colors duration-150 ease-[var(--ease-out-industrial)] hover:border-line-strong hover:text-ink active:translate-y-px disabled:cursor-default disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink-muted"
          >
            {phase === "playing" ? "reconciling…" : "↺ replay"}
          </button>
        </div>
      )}
    </div>
  );
}
