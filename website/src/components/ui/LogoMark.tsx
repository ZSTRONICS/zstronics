/**
 * ZSTRONICS mark — 2C Pinwheel, the recommended brand direction.
 *
 * Geometry is verbatim from design_handoff_zstronics_brand (100×100 grid):
 * three ink bars turning around an open centre, with the left bar in Signal
 * Blue. Do not rotate, tint, fade, round, or re-letter it.
 *
 * `tone`:
 *  - "default"  ink bars, Signal Blue brand — on ground
 *  - "on-dark"  ground bars, brand-light brand — on ink #201E1D
 *  - "on-brand" ground bars, brand at 60% — on Signal Blue
 *
 * `pulse` drives the brand's loading state: the brand bar pulses 1.2s
 * ease-in-out, opacity 1 → 0.4. The brand specifies no spinners.
 */

type Tone = "default" | "on-dark" | "on-brand";

const BARS: Record<Tone, { body: string; brand: string; accentOpacity?: number }> = {
  default: { body: "var(--color-ink)", brand: "var(--color-brand)" },
  "on-dark": { body: "var(--color-ground)", brand: "var(--color-brand-light)" },
  "on-brand": { body: "var(--color-ground)", brand: "var(--color-ground)", accentOpacity: 0.6 },
};

export function PinwheelMark({
  size = 26,
  tone = "default",
  pulse = false,
  className = "",
}: {
  size?: number;
  tone?: Tone;
  pulse?: boolean;
  className?: string;
}) {
  const { body, brand, accentOpacity } = BARS[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      <g fill={body}>
        <rect x="14" y="14" width="48" height="12" />
        <rect x="74" y="14" width="12" height="48" />
        <rect x="38" y="74" width="48" height="12" />
      </g>
      <rect
        x="14"
        y="38"
        width="12"
        height="48"
        fill={brand}
        opacity={accentOpacity}
        className={pulse ? "mark-pulse" : undefined}
      />
    </svg>
  );
}

/**
 * Horizontal lockup: mark + wordmark, with the descriptor line beneath.
 * Wordmark is Archivo 700 at +0.15em, uppercase (2C spec). `LLC` is a
 * separate muted span. The descriptor is dropped below a 24px mark, per the
 * brand's minimum-size rule.
 */
export function LogoMark({
  withWordmark = true,
  withDescriptor = false,
  size = 26,
  tone = "default",
  className = "",
}: {
  withWordmark?: boolean;
  withDescriptor?: boolean;
  size?: number;
  tone?: Tone;
  className?: string;
}) {
  const onLight = tone === "default";
  const showDescriptor = withDescriptor && size >= 24;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <PinwheelMark size={size} tone={tone} />
      {withWordmark && (
        <span className="inline-flex flex-col justify-center gap-1">
          <span className="inline-flex items-baseline gap-1.5">
            <span
              className={`font-bold uppercase tracking-[0.15em] leading-none ${
                onLight ? "text-ink" : "text-ground"
              }`}
              translate="no"
            >
              ZSTRONICS
            </span>
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.14em] leading-none ${
                onLight ? "text-muted" : "text-brand-light"
              }`}
              translate="no"
            >
              LLC
            </span>
          </span>
          {showDescriptor && (
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.22em] leading-none ${
                onLight ? "text-brand" : "text-brand-light"
              }`}
            >
              AI automation &amp; finance operations · USA
            </span>
          )}
        </span>
      )}
    </span>
  );
}
