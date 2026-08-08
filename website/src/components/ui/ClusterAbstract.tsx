import type { NavCluster } from "@/config/site";

/**
 * The pack's "one favourable marker" rule, per cluster identity: three of
 * the four service clusters are automation flows and get the pack's Signal
 * Blue accent on their active node; "know-everything" is a knowledge store
 * rather than a running flow, so it stays neutral `ink-soft` — a deliberate
 * distinction, not a missed accent.
 */
const clusterTint: Record<NavCluster["id"], string> = {
  "automate-operations": "var(--color-brand)",
  "talk-to-customers": "var(--color-brand)",
  "know-everything": "var(--color-ink-soft)",
  "build-and-run": "var(--color-brand)",
};

/**
 * A capability map in an image well — same self-contained pattern as
 * `AbstractScene`: the outer rect is an opaque `ground` fill covering the
 * full viewBox, so the diagram reads the same on `ground` or an `.ink-band`
 * page without needing to invert anything inside it.
 *
 * Colour: exactly one path and one node per cluster carry `tint` (the
 * "primary path" feeding the "active node"); every other path and node is
 * neutral `ink`. Previously all three nodes and both paths carried the tint
 * at reduced opacity — a wash that read as grey, not a marker. Every
 * fill/stroke stays a design token, never a literal hex, and no element
 * anywhere in this file sets `rx`/`ry`.
 */
export function ClusterAbstract({
  cluster,
  className = "",
}: {
  cluster: NavCluster["id"];
  className?: string;
}) {
  const tint = clusterTint[cluster];

  return (
    <div aria-hidden className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 180 90" className="h-auto w-full">
        <rect x="1" y="1" width="178" height="88" fill="var(--color-ground)" stroke="var(--color-line)" />

        {/* primary path: feeds the active node — this figure's one accent */}
        <path d="M20 64 C46 44, 68 44, 94 64" fill="none" stroke={tint} strokeWidth="2" />
        {/* resolved path: active node settling to output, neutral ink */}
        <path d="M86 64 C110 46, 132 46, 160 64" fill="none" stroke="var(--color-ink)" strokeWidth="2" />

        <path d="M24 26 H64 M76 26 H116 M128 26 H156" fill="none" stroke="var(--color-ink)" strokeWidth="2" />

        <circle cx="20" cy="64" r="3" fill="var(--color-ink)" />
        {/* active node */}
        <circle cx="94" cy="64" r="3.4" fill={tint} />
        <circle cx="160" cy="64" r="3" fill="var(--color-ink)" />

        <rect x="18" y="20" width="8" height="8" fill="var(--color-ground-alt)" stroke="var(--color-ink)" />
        <rect x="64" y="20" width="12" height="8" fill="var(--color-ground-alt)" stroke="var(--color-ink)" />
        <rect x="116" y="20" width="12" height="8" fill="var(--color-ground-alt)" stroke="var(--color-ink)" />
      </svg>
    </div>
  );
}
