import type { BlogBlock } from "@/content/blog";

/** A cell reads as numeric if it's a bare number/currency/percent, or the
 * placeholder dash used for "no value" in a figures column. Free-text cells
 * that merely contain a digit ("1 min", "days") stay left-aligned prose —
 * only genuinely tabular columns get pulled right.
 * Known edge case (accepted, not a bug): a column of ALL placeholder dashes
 * (no real number anywhere in it) reads as numeric and gets pulled right,
 * even though it's conceptually a status/prose column that just happens to
 * be empty in every row. None of the 4 live posts hit this; a future post
 * author adding an all-dash column should expect it to right-align. */
function isNumericToken(value: string): boolean {
  const v = value.trim();
  if (v === "—" || v === "–" || v === "-" || v === "") return true;
  return /^\$?-?[\d][\d,]*(\.\d+)?%?$/.test(v);
}

function isNumericColumn(rows: string[][], colIndex: number): boolean {
  return rows.some((row) => (row[colIndex] ?? "").trim() !== "") &&
    rows.every((row) => isNumericToken(row[colIndex] ?? ""));
}

/** Renders the 8 typed content blocks as a document, not a stack of cards.
 * Continuous prose (p / ul / quote / callout) holds a 68ch reading measure;
 * headings, rules, code, and tables run the full article column. */
export function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div>
      {blocks.map((block, idx) => {
        const gap = idx === 0 ? "" : "mt-6";

        if (block.type === "p") {
          return (
            <p key={idx} className={`${gap} max-w-[68ch] leading-relaxed text-ink-soft`}>
              {block.text}
            </p>
          );
        }

        if (block.type === "h2") {
          return (
            <h2
              key={idx}
              className={`${idx === 0 ? "" : "rule-t mt-12 pt-6"} text-2xl font-semibold tracking-[-0.02em] text-ink`}
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={idx}
              className={`${idx === 0 ? "" : "mt-8"} text-xl font-semibold tracking-[-0.01em] text-ink`}
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={idx}
              role="list"
              className={`${gap} max-w-[68ch] list-none space-y-2 leading-relaxed text-ink-soft`}
            >
              {block.items.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden className="shrink-0 text-brand">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "code") {
          return (
            <div key={idx} className={`${gap} screen-frame`}>
              <p className="label px-4 pt-3 text-ground/50">{block.lang}</p>
              <pre className="overflow-x-auto p-4 text-[0.8125rem] leading-relaxed">
                <code>{block.code}</code>
              </pre>
            </div>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote key={idx} className={`${gap} margin-note max-w-[68ch]`}>
              <p className="font-medium text-ink">{block.text}</p>
            </blockquote>
          );
        }

        if (block.type === "callout") {
          return (
            <aside key={idx} className={`${gap} margin-note max-w-[68ch]`}>
              <p className="label text-brand">{block.title}</p>
              <p className="mt-2 leading-relaxed text-ink-soft">{block.text}</p>
            </aside>
          );
        }

        // table
        const numericCols = block.headers.map((_, i) => isNumericColumn(block.rows, i));
        return (
          <div key={idx} className={`${gap} overflow-x-auto`}>
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-ground-alt">
                <tr className="border-b border-line">
                  {block.headers.map((header, i) => (
                    <th
                      key={`${header}-${i}`}
                      className={`label px-3 py-2.5 text-ink ${numericCols[i] ? "text-right" : "text-left"}`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="spec-row">
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`px-3 py-2.5 align-top text-ink-soft ${
                          numericCols[cellIdx] ? "tnum text-right" : "text-left"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
