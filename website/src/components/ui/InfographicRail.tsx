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
 *
 * The glyphs are markers, not actions: they render in `muted`. Signal Blue in
 * here would put four to eight primary-weight accents in one viewport, and
 * the brand allows one.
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
        <article key={`${item.label}-${item.value}`} className={feature ? "p-4 md:p-6" : "p-4"}>
          <div className="flex items-center justify-between gap-2">
            <p className="label text-muted">{item.label}</p>
            <Glyph name={item.icon} className={`text-muted ${feature ? "size-5" : "size-4"}`} />
          </div>
          <p
            className={`tnum font-bold tracking-h1 text-ink ${
              feature ? "mt-4 text-2xl md:text-kpi" : "mt-2.5 text-xl md:text-2xl"
            }`}
          >
            {item.value}
          </p>
          {item.detail && (
            <p
              className={`leading-relaxed text-ink-soft ${feature ? "mt-2.5 text-sm" : "mt-1.5 text-xs"}`}
            >
              {item.detail}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
