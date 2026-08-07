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
    <div className={`ink-grid ${compact ? "grid-cols-2" : "md:grid-cols-4"}`}>
      {items.map((item) => (
        <article key={`${item.label}-${item.value}`} className={feature ? "p-4" : "p-3"}>
          <div className="flex items-center justify-between gap-2">
            <p className="label text-muted">{item.label}</p>
            <Glyph name={item.icon} className={`text-brand ${feature ? "size-5" : "size-4"}`} />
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
              className={`leading-relaxed text-ink-soft ${feature ? "mt-2 text-sm" : "mt-1 text-xs"}`}
            >
              {item.detail}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
