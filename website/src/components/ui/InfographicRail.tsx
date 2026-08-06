import { Glyph, type GlyphName } from "@/components/ui/Glyph";

export interface InfographicItem {
  label: string;
  value: string;
  detail?: string;
  icon: GlyphName;
}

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
    <div className={`grid gap-3 ${compact ? "grid-cols-2" : "md:grid-cols-4"}`}>
      {items.map((item) => (
        <article
          key={`${item.label}-${item.value}`}
          className={`rounded-[var(--radius-panel)] border border-line bg-surface ${feature ? "p-4" : "p-3"}`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="mono-label text-ink-subtle">{item.label}</p>
            {feature ? (
              <span className="inline-flex items-center justify-center rounded-[var(--radius-panel)] border border-line-strong bg-raised p-2.5">
                <Glyph name={item.icon} className="size-8 text-accent" />
              </span>
            ) : (
              <Glyph name={item.icon} className="size-4 text-accent" />
            )}
          </div>
          <p className={`tnum font-semibold text-ink ${feature ? "mt-3 text-2xl" : "mt-1.5 text-lg"}`}>{item.value}</p>
          {item.detail && (
            <p className={`leading-relaxed text-ink-muted ${feature ? "mt-2 text-sm" : "mt-1 text-xs"}`}>{item.detail}</p>
          )}
        </article>
      ))}
    </div>
  );
}
