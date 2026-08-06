"use client";

/**
 * THE SIGNATURE animation — n8n-style workflow executing (SYNTHESIS §4 row 1).
 * Home hero (+ reused on /services/n8n-automation). Plays on MOUNT — never
 * scroll-gated (LCP law) — and pauses whenever useIsActive reports the panel
 * offscreen or the tab backgrounded. Reduced motion = completed static state
 * (markup defaults ARE the end state; GSAP rewinds before first paint).
 * transform / opacity / stroke-dashoffset only.
 */

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

import { AnimFrame } from "@/components/animations/shared";
import { easeGsap } from "@/components/motion/tokens";
import { useIsActive } from "@/components/motion/useInViewOnce";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

import { COMPACT, FULL, GLYPHS, triggerPath, type WfLayout } from "./nodes";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, MotionPathPlugin);

/* marching ants for completed edges — .rm-stop (global) freezes under
   prefers-reduced-motion; .zst-wf-paused freezes when offscreen/background */
const ANTS_CSS = `
@keyframes zst-wf-flow { to { stroke-dashoffset: -12; } }
.zst-wf-ants { stroke-dasharray: 6 6; animation: zst-wf-flow 0.5s linear infinite; }
.zst-wf-paused .zst-wf-ants { animation-play-state: paused; }
`;

function isEl<T>(el: T | null): el is T {
  return el !== null;
}

export interface WorkflowAnimationProps {
  className?: string;
  /** compact = mobile-tuned 380×520 vertical layout, 5 nodes */
  variant?: "full" | "compact";
}

export default function WorkflowAnimation({
  className,
  variant = "full",
}: WorkflowAnimationProps) {
  const data: WfLayout = variant === "compact" ? COMPACT : FULL;
  const S = data.nodeSize;
  const reduced = useReducedMotionSafe();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [rootRef, isActive] = useIsActive<HTMLDivElement>();
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  /* per-element refs, index-aligned with layout data */
  const edgeEls = useRef<(SVGPathElement | null)[]>([]);
  const antEls = useRef<(SVGPathElement | null)[]>([]);
  const hotEls = useRef<(SVGPathElement | SVGRectElement | null)[]>([]);
  const badgeEls = useRef<(SVGGElement | null)[]>([]);
  const tickEls = useRef<(SVGPathElement | null)[]>([]);
  const dotEls = useRef<(SVGGElement | null)[]>([]);
  const stubEls = useRef<(SVGGElement | null)[]>([]);
  const pillEl = useRef<SVGGElement | null>(null);
  const glowEl = useRef<SVGRectElement | null>(null);
  const trigEl = useRef<SVGGElement | null>(null);

  useGSAP(
    () => {
      if (reduced) return;
      const edges = edgeEls.current;
      const ants = antEls.current;
      const edgeList = edges.filter(isEl);
      const antList = ants.filter(isEl);
      const hotList = hotEls.current.filter(isEl);
      const badgeList = badgeEls.current.filter(isEl);
      const tickList = tickEls.current.filter(isEl);
      const dotList = dotEls.current.filter(isEl);
      const stubList = stubEls.current.filter(isEl);
      const trig = trigEl.current;
      const glow = glowEl.current;
      const pill = pillEl.current;
      if (!trig || edgeList.length === 0) return;

      const tl = gsap.timeline({
        paused: true, // isActive effect below starts it — no frame races
        repeat: -1,
        repeatDelay: 1.8,
        defaults: { ease: easeGsap.out },
      });

      /* 0 · rewind: markup defaults are the COMPLETED state (reduced-motion +
         SSR paint); the timeline resets everything to pre-run at t=0 */
      tl.set(edgeList, { strokeDashoffset: 1 }, 0)
        .set(antList, { autoAlpha: 0 }, 0)
        .set(hotList, { opacity: 0 }, 0)
        .set(badgeList, { scale: 0, transformOrigin: "50% 50%" }, 0)
        .set(tickList, { drawSVG: "0%" }, 0)
        .set(dotList, { autoAlpha: 0 }, 0)
        .set(stubList, { autoAlpha: 0 }, 0)
        .set(trig, { scale: 1, transformOrigin: "50% 50%" }, 0);
      if (glow) tl.set(glow, { autoAlpha: 0 }, 0);
      if (pill) tl.set(pill, { autoAlpha: 0, y: 3 }, 0);

      /** green corner tick: badge pops 0→1.15→1, tick path DrawSVGs in */
      const popTick = (nodeIdx: number, at: number) => {
        const badge = badgeEls.current[nodeIdx];
        const tick = tickEls.current[nodeIdx];
        if (!badge || !tick) return;
        tl.to(
          badge,
          {
            keyframes: [
              { scale: 1.15, duration: 0.16, ease: "power2.out" },
              { scale: 1, duration: 0.12, ease: "power2.inOut" },
            ],
          },
          at,
        );
        tl.to(tick, { drawSVG: "100%", duration: 0.2, ease: "power2.out" }, at + 0.08);
      };

      /* 1 · connectors draw in sequentially (pathLength=1 dashoffset trick) */
      tl.to(
        edgeList,
        { strokeDashoffset: 0, duration: 0.4, stagger: 0.08, ease: "power2.inOut" },
        0.05,
      );
      tl.to(stubList, { autoAlpha: 1, duration: 0.3 }, 0.5);
      let t = 0.05 + 0.4 + 0.08 * (edgeList.length - 1) + 0.15;

      /* 2 · trigger fires: scale pulse + pre-blurred accent glow crossfade */
      tl.to(
        trig,
        {
          keyframes: [
            { scale: 1.06, duration: 0.22, ease: "power2.out" },
            { scale: 1, duration: 0.28, ease: "power2.inOut" },
          ],
        },
        t,
      );
      if (glow) {
        tl.to(
          glow,
          {
            keyframes: [
              { autoAlpha: 0.5, duration: 0.2 },
              { autoAlpha: 0, duration: 0.35 },
            ],
          },
          t,
        );
      }
      const hot0 = hotEls.current[0];
      if (hot0) tl.to(hot0, { opacity: 1, duration: 0.2 }, t);
      popTick(0, t + 0.32);
      t += 0.6;

      /* 3 · the run: data dot rides each edge (MotionPath), target node border
         brightens to accent, tick pops, marching ants switch on per edge */
      data.hops.forEach((hop) => {
        hop.forEach((edgeIdx, k) => {
          const dot = dotEls.current[k];
          const pathEl = edges[edgeIdx];
          const edge = data.edges[edgeIdx];
          if (!dot || !pathEl || !edge) return;
          tl.fromTo(dot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: "power1.out" }, t);
          tl.to(
            dot,
            {
              duration: 0.55,
              ease: "power1.inOut",
              motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5] },
            },
            t,
          );
          tl.to(dot, { autoAlpha: 0, duration: 0.12 }, t + 0.52);
          const hot = hotEls.current[edge.to];
          if (hot) tl.to(hot, { opacity: 1, duration: 0.18 }, t + 0.5);
          const ant = ants[edgeIdx];
          if (ant) tl.to(ant, { autoAlpha: 0.85, duration: 0.25 }, t + 0.55);
          popTick(edge.to, t + 0.62 + k * 0.1);
          /* "12 items" pill fades in as the counted batch leaves Qualify */
          if (edge.pill && pill) {
            tl.fromTo(
              pill,
              { autoAlpha: 0, y: 3 },
              { autoAlpha: 1, y: 0, duration: 0.3 },
              t + 0.15,
            );
          }
        });
        t += 0.9;
      });

      /* 4 · settle: accent borders relax to resting emphasis, ants keep marching */
      tl.to(hotList, { opacity: 0.35, duration: 0.5, ease: "power2.inOut" }, t + 0.05);

      tlRef.current = tl;
      return () => {
        tlRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [reduced, variant] },
  );

  /* play on mount (not scroll-gated); pause offscreen / backgrounded tab */
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (isActive) tl.play();
    else tl.pause();
  }, [isActive, reduced, variant]);

  const trigNode = data.nodes[0];
  const pillData = data.edges.find((e) => e.pill)?.pill;
  const st = data.sticky;
  const mono = "var(--font-mono)";
  const haloProps = {
    stroke: "var(--color-panel)",
    strokeWidth: 4,
    paintOrder: "stroke",
    strokeLinejoin: "round",
  } as const;

  return (
    <AnimFrame
      label="Animated n8n-style automation workflow executing: a new-lead webhook trigger fires, data flows through Claude qualification and a score branch into CRM upsert, reply drafting and a WhatsApp notification — each step completing with a green check."
      title="workflow · lead-intake.json"
      className={className}
    >
      <div ref={rootRef} className={isActive ? undefined : "zst-wf-paused"}>
        <style>{ANTS_CSS}</style>
        <svg
          viewBox={data.viewBox}
          className="rm-stop block h-auto w-full select-none"
          aria-hidden
        >
          <defs>
            {/* n8n authenticity tell #1: dot-grid canvas, 18px, 5% white */}
            <pattern id={`${uid}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="rgba(244,245,246,0.05)" />
            </pattern>
            <radialGradient id={`${uid}-halo`}>
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
            {/* static blur for the pre-blurred glow shape (opacity-only anim) */}
            <filter id={`${uid}-blur`} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>

          <rect width="100%" height="100%" fill={`url(#${uid}-dots)`} />

          {/* sticky note — muted amber, low saturation */}
          <g
            transform={`rotate(${st.rotate} ${st.x + st.w / 2} ${st.y + st.h / 2})`}
            opacity={0.9}
          >
            <rect
              x={st.x}
              y={st.y}
              width={st.w}
              height={st.h}
              rx={6}
              fill="var(--color-warn)"
              fillOpacity={0.07}
              stroke="var(--color-warn)"
              strokeOpacity={0.28}
            />
            <text
              x={st.x + st.w / 2}
              y={st.y + st.h / 2 + 4}
              textAnchor="middle"
              fill="var(--color-warn)"
              fillOpacity={0.75}
              style={{ fontFamily: mono, fontSize: data.labelSize - 1 }}
            >
              {st.text}
            </text>
          </g>

          {/* base connectors — 2px n8n beziers, self-drawing */}
          {data.edges.map((e, i) => (
            <path
              key={`e${i}`}
              ref={(el) => {
                edgeEls.current[i] = el;
              }}
              d={e.d}
              pathLength={1}
              fill="none"
              stroke="var(--color-ink-subtle)"
              strokeWidth={2}
              style={{ strokeDasharray: "1", strokeDashoffset: "0" }}
            />
          ))}

          {/* marching-ants overlays for completed edges */}
          {data.edges.map((e, i) => (
            <path
              key={`a${i}`}
              ref={(el) => {
                antEls.current[i] = el;
              }}
              className="zst-wf-ants"
              d={e.d}
              fill="none"
              stroke="var(--color-ok)"
              strokeWidth={2}
              opacity={0.85}
            />
          ))}

          {/* "+" stubs on trailing outputs */}
          {data.stubs.map((s, i) => (
            <g
              key={`s${i}`}
              ref={(el) => {
                stubEls.current[i] = el;
              }}
            >
              <path d={s.d} fill="none" stroke="var(--color-ink-subtle)" strokeWidth={2} />
              <rect
                x={s.cx - 9}
                y={s.cy - 9}
                width={18}
                height={18}
                rx={3}
                fill="var(--color-raised)"
                stroke="var(--color-line-strong)"
              />
              <path
                d={`M ${s.cx - 4},${s.cy} h 8 M ${s.cx},${s.cy - 4} v 8`}
                stroke="var(--color-ink-muted)"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* item-count pill riding one edge */}
          {pillData && (
            <g ref={pillEl}>
              <rect
                x={pillData.x - 30}
                y={pillData.y - 9}
                width={60}
                height={18}
                rx={9}
                fill="var(--color-raised)"
                stroke="var(--color-line-strong)"
              />
              <text
                x={pillData.x}
                y={pillData.y + 3.5}
                textAnchor="middle"
                fill="var(--color-ink-muted)"
                style={{ fontFamily: mono, fontSize: data.subSize }}
              >
                {pillData.label}
              </text>
            </g>
          )}

          {/* pre-blurred accent glow behind the trigger (crossfaded via opacity) */}
          <rect
            ref={glowEl}
            x={trigNode.x - 4}
            y={trigNode.y - 4}
            width={S + 8}
            height={S + 8}
            rx={S / 2}
            fill="var(--color-accent)"
            opacity={0}
            filter={`url(#${uid}-blur)`}
          />

          {/* nodes: half-pill trigger + rx-8 rounded squares, labels BELOW */}
          {data.nodes.map((n, i) => {
            const cx = n.x + S / 2;
            const body = (
              <>
                {n.kind === "trigger" ? (
                  <path
                    d={triggerPath(n.x, n.y, S)}
                    fill="var(--color-raised)"
                    stroke="var(--color-line-strong)"
                    strokeWidth={2}
                  />
                ) : (
                  <rect
                    x={n.x}
                    y={n.y}
                    width={S}
                    height={S}
                    rx={8}
                    fill="var(--color-raised)"
                    stroke="var(--color-line-strong)"
                    strokeWidth={2}
                  />
                )}
                <path
                  d={GLYPHS[n.glyph]}
                  transform={`translate(${cx}, ${n.y + S / 2}) scale(${S / 96})`}
                  fill="none"
                  stroke="var(--color-ink-muted)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                {/* accent "hot" border — opacity-only brighten */}
                {n.kind === "trigger" ? (
                  <path
                    ref={(el) => {
                      hotEls.current[i] = el;
                    }}
                    d={triggerPath(n.x, n.y, S)}
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth={2}
                    opacity={0.35}
                  />
                ) : (
                  <rect
                    ref={(el) => {
                      hotEls.current[i] = el;
                    }}
                    x={n.x}
                    y={n.y}
                    width={S}
                    height={S}
                    rx={8}
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth={2}
                    opacity={0.35}
                  />
                )}
              </>
            );
            return (
              <g key={n.id}>
                {/* only the trigger scales (pulse) — ports stay anchored */}
                {i === 0 ? <g ref={trigEl}>{body}</g> : body}

                {/* ports */}
                {n.inPort &&
                  (data.flow === "h" ? (
                    <rect
                      x={n.inPort[0] - 2}
                      y={n.inPort[1] - 5}
                      width={4}
                      height={10}
                      rx={1.5}
                      fill="var(--color-ink-subtle)"
                    />
                  ) : (
                    <rect
                      x={n.inPort[0] - 5}
                      y={n.inPort[1] - 2}
                      width={10}
                      height={4}
                      rx={1.5}
                      fill="var(--color-ink-subtle)"
                    />
                  ))}
                {n.outPorts.map((p, pi) => (
                  <circle key={pi} cx={p[0]} cy={p[1]} r={4} fill="var(--color-ink-subtle)" />
                ))}

                {/* green success badge, top-right corner */}
                <g
                  ref={(el) => {
                    badgeEls.current[i] = el;
                  }}
                  transform={`translate(${n.x + S - 4} ${n.y + 4})`}
                >
                  <circle r={8} fill="var(--color-ok)" stroke="var(--color-panel)" strokeWidth={2} />
                  <path
                    ref={(el) => {
                      tickEls.current[i] = el;
                    }}
                    d="M -3.5,0.5 L -1,3 L 3.5,-2.5"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* mono label below the node (n8n tell) — panel halo so it
                    stays legible where wires pass beneath */}
                <text
                  x={cx}
                  y={n.y + S + data.labelDy}
                  textAnchor="middle"
                  fill="var(--color-ink-muted)"
                  {...haloProps}
                  style={{ fontFamily: mono, fontSize: data.labelSize }}
                >
                  {n.label}
                </text>
                {n.sub && (
                  <text
                    x={cx}
                    y={n.y + S + data.subDy}
                    textAnchor="middle"
                    fill="var(--color-ink-subtle)"
                    {...haloProps}
                    style={{ fontFamily: mono, fontSize: data.subSize }}
                  >
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}

          {/* traveling data dots (2 = widest hop, the branch) — topmost */}
          {[0, 1].map((k) => (
            <g
              key={`d${k}`}
              ref={(el) => {
                dotEls.current[k] = el;
              }}
              opacity={0}
            >
              <circle r={10} fill={`url(#${uid}-halo)`} />
              <circle r={4} fill="var(--color-accent)" />
            </g>
          ))}
        </svg>
      </div>
    </AnimFrame>
  );
}
