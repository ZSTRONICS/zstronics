/**
 * Original ZSTronics mark: a rounded-square node (workflow-node language)
 * with ZS glyph + wordmark. No third-party visual borrowed.
 */
export function LogoMark({
  withWordmark = true,
  className = "",
}: {
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        aria-hidden
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="6"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
        />
        <text
          x="14"
          y="18.5"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="700"
          fill="var(--color-ink)"
        >
          ZS
        </text>
        <circle cx="26.5" cy="14" r="2.2" fill="var(--color-accent)" />
      </svg>
      {withWordmark && (
        <span className="font-semibold tracking-[-0.02em] text-ink" translate="no">
          ZSTRONICS
        </span>
      )}
    </span>
  );
}
