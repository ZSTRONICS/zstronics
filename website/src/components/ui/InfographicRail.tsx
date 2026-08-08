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
 *
 * Divider rules are computed per cell from its real row/column position at
 * each breakpoint (not `divide-x`/`divide-y`, which key off DOM order via
 * `:not(:last-child)` and misfire on wrapped rows — e.g. a 2-col grid of 4
 * items would get a stray top rule on the row-one, column-two cell). Column
 * count is fixed per variant: 2 for `compact` at every breakpoint, 1 below
 * `md` and 4 from `md` up otherwise — so `row = floor(index / columns)` and
 * `col = index % columns` are exact, and only cells whose row/col is greater
 * than zero get a rule, on the side that actually borders a previous cell.
 */
function dividerClasses(index: number, compact: boolean): string {
  const classes: string[] = [];

  if (compact) {
    // 2 columns at every breakpoint — no responsive switch to account for.
    const row = Math.floor(index / 2);
    const col = index % 2;
    if (row > 0) classes.push("border-t");
    if (col === 1) classes.push("border-l");
  } else {
    // 1 column below md (every non-first item stacks under a top rule),
    // 4 columns from md up (only a second row, if one ever exists, does).
    const mobileRow = index;
    const mdRow = Math.floor(index / 4);
    const mdCol = index % 4;
    if (mobileRow > 0) classes.push("border-t");
    if (mobileRow > 0 && mdRow === 0) classes.push("md:border-t-0");
    if (mdCol !== 0) classes.push("md:border-l");
  }

  if (classes.length) classes.push("border-line");
  return classes.join(" ");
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
    <div className={`grid ${compact ? "grid-cols-2" : "grid-cols-1 md:grid-cols-4"}`}>
      {items.map((item, index) => (
        <article
          key={`${item.label}-${item.value}`}
          className={`${feature ? "p-4 md:p-6" : "p-4"} ${dividerClasses(index, compact)}`}
        >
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
