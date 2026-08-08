type SceneVariant = "pricing" | "process" | "work" | "about" | "services";

const sceneCopy: Record<SceneVariant, { title: string; subtitle: string }> = {
  pricing: {
    title: "Commercial architecture",
    subtitle: "Scope, risk, and cost boundaries visualized before build starts.",
  },
  process: {
    title: "Execution lifecycle",
    subtitle: "Audit to handover path with ownership and control points.",
  },
  work: {
    title: "Proof system",
    subtitle: "Demos, run logs, and deliverables in one operational evidence chain.",
  },
  about: {
    title: "Engineering posture",
    subtitle: "Company principles translated into shipping behavior and controls.",
  },
  services: {
    title: "Service topology",
    subtitle: "Clustered capabilities connected by shared tooling and runtime standards.",
  },
};

/**
 * A diagram in an image well, not a boxed card.
 *
 * The SVG paints its own 2px ink outline over a `ground-alt` well — that IS
 * the frame, and it is the handoff's actual use for `ground-alt`. The figure
 * therefore carries no border of its own; wrapping it in one would be a frame
 * inside a frame. Because that well is opaque and covers the full viewBox,
 * the diagram is self-contained: it reads the same whether the page around
 * it is `ground` or an `.ink-band` — nothing inside it needs to invert.
 *
 * Colour: one path and one node carry Signal Blue — the "primary path" run
 * feeding the "active node" — the rest of the route is neutral `ink`. This
 * is the pack's KPI-delta rule (one favourable marker, not a wash) applied
 * to a diagram instead of a number; every fill/stroke is a design token
 * (`var(--color-*)`), never a literal hex.
 *
 * `figNumber` / `figLabel` render the FIG line inside this figcaption. Every
 * caller used to print its own `<p className="fig-label">` next to the figure
 * — orphaned from the `<figure>` for assistive tech, and on several pages
 * stacked directly under the caption this component already renders.
 */
export function AbstractScene({
  variant,
  compact = false,
  figNumber,
  figLabel,
  className = "",
}: {
  variant: SceneVariant;
  compact?: boolean;
  figNumber?: string;
  figLabel?: string;
  className?: string;
}) {
  const copy = sceneCopy[variant];

  return (
    <figure className={className}>
      <svg viewBox="0 0 320 160" className="h-auto w-full" aria-hidden>
        <rect
          x="1"
          y="1"
          width="318"
          height="158"
          fill="var(--color-ground-alt)"
          stroke="var(--color-ink)"
          strokeWidth="2"
        />

        <rect x="22" y="24" width="70" height="20" fill="var(--color-ground)" stroke="var(--color-line)" />
        <rect x="125" y="24" width="70" height="20" fill="var(--color-ground)" stroke="var(--color-line)" />
        <rect x="228" y="24" width="70" height="20" fill="var(--color-ground)" stroke="var(--color-line)" />

        {/* primary path: feeds the active node — this figure's one accent */}
        <path d="M57 44 C70 66, 112 66, 160 98" fill="none" stroke="var(--color-brand)" strokeWidth="2" />
        {/* resolved path: active node settling to output, neutral ink */}
        <path d="M160 98 C196 72, 238 72, 263 44" fill="none" stroke="var(--color-ink)" strokeWidth="2" />

        <circle cx="57" cy="44" r="3.8" fill="var(--color-ink)" />
        {/* active node */}
        <circle cx="160" cy="98" r="4.2" fill="var(--color-brand)" />
        <circle cx="263" cy="44" r="3.8" fill="var(--color-ink)" />

        <rect x="100" y="112" width="120" height="24" fill="var(--color-ground)" stroke="var(--color-ink)" strokeWidth="2" />
        <path d="M118 124 H202" stroke="var(--color-ink)" strokeWidth="2" />
      </svg>

      <figcaption className="mt-3">
        <p className="fig-label">
          {figNumber ? (
            <>
              FIG. <b>{figNumber}</b> — {figLabel ?? copy.title}
            </>
          ) : (
            "Abstract map"
          )}
        </p>
        <p className={`mt-2 font-medium text-ink ${compact ? "text-sm" : "text-base"}`}>
          {copy.title}
        </p>
        <p className={`mt-1 text-ink-soft ${compact ? "text-xs" : "text-sm"}`}>
          {copy.subtitle}
        </p>
      </figcaption>
    </figure>
  );
}
