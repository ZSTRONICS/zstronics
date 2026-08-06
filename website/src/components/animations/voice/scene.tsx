"use client";

/**
 * Voice waveform canvas scene — loaded via next/dynamic ssr:false from ./index.
 *
 * Plain-rAF state machine (no GSAP — per SYNTHESIS §4 row 6 this is one of the
 * two canvas scenes): listening → caller speaks → agent replies → booked →
 * rest (repeatDelay) → loop. The rAF loop eases amplitude / speed / color
 * toward per-phase targets (`v += (target − v) · min(1, dt·k)`); phase
 * transitions fade mono transcript rows in below the ribbon (opacity +
 * transform only). All per-frame state lives in refs. DPR capped at 2.
 * Gated by useCanvasSlot (IO visibility + document.hidden + canvas arbiter).
 */

import { useCallback, useEffect, useRef } from "react";
import { useCanvasSlot } from "@/components/animations/shared";
import { LAYERS, TranscriptBlock, waveY, type VoiceVariant } from "./index";

type Rgb = [number, number, number];

interface SceneProps {
  variant?: VoiceVariant;
}

/* ─── phase machine ──────────────────────────────────────────────────────────
 * amp: base amplitude target (0..1) · speed: angular-velocity multiplier
 * mod: speech-cadence floor (null = steady) · line: transcript row to reveal
 */
const PHASES = [
  { id: "listening", dur: 1.6, amp: 0.16, speed: 0.55, color: "accent", mod: null, line: null, status: "listening" },
  { id: "caller", dur: 2.6, amp: 0.95, speed: 1.65, color: "muted", mod: 0.5, line: 0, status: "caller speaking" },
  { id: "agent", dur: 3.0, amp: 0.6, speed: 1.2, color: "accent", mod: 0.68, line: 1, status: "agent speaking" },
  { id: "booked", dur: 2.4, amp: 0.22, speed: 0.7, color: "ok", mod: null, line: 2, status: "booked ✓" },
  { id: "rest", dur: 1.8, amp: 0.13, speed: 0.5, color: "accent", mod: null, line: null, status: "call complete" },
] as const;

const NEUTRAL: Rgb = [154, 160, 165];

function parseHex(raw: string): Rgb | null {
  const m = raw.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let hex = m[1];
  if (hex.length === 3)
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  const num = parseInt(hex, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export default function VoiceScene({ variant = "full" }: SceneProps) {
  const compact = variant === "compact";
  const points = compact ? 110 : 200;

  const [slotRef, running] = useCanvasSlot<HTMLDivElement>();
  const waveRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const palRef = useRef<{ accent: Rgb; muted: Rgb; ok: Rgb; baseline: string }>(
    { accent: NEUTRAL, muted: NEUTRAL, ok: NEUTRAL, baseline: "rgba(128,128,128,0.1)" },
  );
  /** all per-frame state — never React state (animation law §4) */
  const stRef = useRef({
    clock: 0,
    phaseIdx: 0,
    phaseStart: 0,
    amp: 0.5, // starts at the static-fallback pose, relaxes into "listening"
    speed: 0.55,
    phi: 2.4, // matches the fallback SVG snapshot for a seamless takeover
    col: [...NEUTRAL] as Rgb,
  });

  /* ─── transcript / status DOM (opacity + transform only, CSS-transitioned) */

  const showLine = useCallback((i: number) => {
    const el = lineRefs.current[i];
    if (!el) return;
    el.style.transitionDuration = "0.3s, 0.3s";
    el.style.transitionDelay = "0s, 0s";
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  }, []);

  const hideAllLines = useCallback(() => {
    lineRefs.current.forEach((el, i) => {
      if (!el) return;
      // exit ≈ 65% of the 0.3s enter (animation law §9), tiny stagger
      el.style.transitionDuration = "0.2s, 0.2s";
      el.style.transitionDelay = `${i * 0.05}s, ${i * 0.05}s`;
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
    });
  }, []);

  const applyPhase = useCallback(
    (idx: number) => {
      const st = stRef.current;
      st.phaseIdx = idx;
      st.phaseStart = st.clock;
      const p = PHASES[idx];
      if (statusRef.current) statusRef.current.textContent = p.status;
      if (p.id === "listening") hideAllLines();
      else if (p.line !== null) showLine(p.line);
    },
    [hideAllLines, showLine],
  );

  /* ─── simulation step (delta-time clamped by caller) ─────────────────── */

  const step = useCallback(
    (dt: number) => {
      const st = stRef.current;
      st.clock += dt;
      if (st.clock - st.phaseStart >= PHASES[st.phaseIdx].dur) {
        applyPhase((st.phaseIdx + 1) % PHASES.length);
      }
      const p = PHASES[st.phaseIdx];

      // speech cadence: deterministic burst/pause modulation of the target
      let target = p.amp;
      if (p.mod !== null) {
        const burst = Math.abs(
          Math.sin(st.clock * 3.9) * Math.sin(st.clock * 1.3 + 0.7),
        );
        target *= p.mod + (1 - p.mod) * burst;
      }
      st.amp += (target - st.amp) * Math.min(1, dt * 6);
      st.speed += (p.speed - st.speed) * Math.min(1, dt * 4);
      st.phi += dt * st.speed * 2.4;

      const pal = palRef.current;
      const tc =
        p.color === "muted" ? pal.muted : p.color === "ok" ? pal.ok : pal.accent;
      for (let k = 0; k < 3; k++) {
        st.col[k] += (tc[k] - st.col[k]) * Math.min(1, dt * 5);
      }
    },
    [applyPhase],
  );

  /* ─── draw: baseline + 3 translucent ribbon layers ───────────────────── */

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const { w, h, dpr } = sizeRef.current;
    if (!canvas || !ctx || w === 0) return;
    const st = stRef.current;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const midY = h / 2;

    ctx.strokeStyle = palRef.current.baseline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();

    const H = h * 0.36;
    const r = Math.round(st.col[0]);
    const g = Math.round(st.col[1]);
    const b = Math.round(st.col[2]);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (let j = 0; j < LAYERS.length; j++) {
      ctx.strokeStyle = `rgba(${r},${g},${b},${LAYERS[j].alpha})`;
      ctx.lineWidth = LAYERS[j].width;
      ctx.beginPath();
      for (let i = 0; i < points; i++) {
        const t = i / (points - 1);
        const x = t * w;
        const y = midY + waveY(t, st.phi, j) * st.amp * H;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }, [points]);

  /* ─── mount: resolve token colors, fit canvas (DPR ≤ 2), first frame ──── */

  useEffect(() => {
    const wrap = waveRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const cs = getComputedStyle(wrap);
    const read = (name: string): Rgb =>
      parseHex(cs.getPropertyValue(name)) ?? NEUTRAL;
    const pal = palRef.current;
    pal.accent = read("--color-accent");
    pal.muted = read("--color-ink-muted");
    pal.ok = read("--color-ok");
    const line = cs.getPropertyValue("--color-line").trim();
    if (line) pal.baseline = line;
    stRef.current.col = [...pal.accent];

    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      draw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  /* ─── the rAF loop — only while slot held (visible + foreground + token) ─ */

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, step, draw]);

  return (
    <div ref={slotRef}>
      <div ref={waveRef} className={`relative ${compact ? "h-28" : "h-40"}`}>
        <span
          ref={statusRef}
          className="mono-label absolute top-2.5 left-3 text-ink-subtle"
        >
          listening
        </span>
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
      <TranscriptBlock
        compact={compact}
        hiddenStart
        lineRef={(el, i) => {
          lineRefs.current[i] = el;
        }}
      />
    </div>
  );
}
