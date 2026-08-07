import { Glyph, type GlyphName } from "@/components/ui/Glyph";

export interface InfographicItem {
  label: string;
  value: string;
  detail?: string;
  icon: GlyphName;
}

/**
 * A ruled spec row, not a row of cards — these cells hold no interaction, so
 * the design law says divide them with rules instead of boxing each one.
 */
export function InfographicRail({
  items,
  compact = false,
  emphasis = "standard",
}: {
  items: InfographicItem[];
  compact?: boolean;
  emphasis?: "standard" | "feature";
}) {
  const feature = emphasis === "feature";

  return (
    <div
      className={`grid divide-line border-y border-line ${
        compact
          ? "grid-cols-2 divide-x divide-y [&>*:nth-child(-n+2)]:border-t-0 [&>*:nth-child(2n)]:border-r-0"
          : "divide-y md:grid-cols-4 md:divide-x md:divide-y-0"
      }`}
    >
      {items.map((item) => (
        <article key={`${item.label}-${item.value}`} className={feature ? "p-4" : "p-3"}>
          <div className="flex items-center justify-between gap-2">
            <p className="mono-label text-ink-subtle">{item.label}</p>
            <Glyph name={item.icon} className={`text-accent ${feature ? "size-5" : "size-4"}`} />
          </div>
          <p
            className={`tnum font-semibold tracking-display text-ink ${
              feature ? "mt-3 text-2xl" : "mt-1.5 text-lg"
            }`}
          >
            {item.value}
          </p>
          {item.detail && (
            <p
              className={`leading-relaxed text-ink-muted ${feature ? "mt-2 text-sm" : "mt-1 text-xs"}`}
            >
              {item.detail}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
