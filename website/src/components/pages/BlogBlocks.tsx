import type { BlogBlock } from "@/content/blog";

export function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => {
        if (block.type === "p") {
          return (
            <p key={idx} className="leading-relaxed text-ink-muted">
              {block.text}
            </p>
          );
        }

        if (block.type === "h2") {
          return (
            <h2 key={idx} className="pt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3 key={idx} className="text-xl font-semibold tracking-[-0.01em] text-ink">
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-5 leading-relaxed text-ink-muted">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "code") {
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-panel p-4 text-xs leading-relaxed text-ink"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={idx}
              className="border-l-2 border-accent bg-surface px-4 py-3 text-ink"
            >
              {block.text}
            </blockquote>
          );
        }

        if (block.type === "callout") {
          return (
            <aside key={idx} className="rounded-[var(--radius-panel)] border border-line-strong bg-raised p-4">
              <p className="mono-label text-accent">{block.title}</p>
              <p className="mt-2 leading-relaxed text-ink-muted">{block.text}</p>
            </aside>
          );
        }

        return (
          <div key={idx} className="overflow-x-auto rounded-[var(--radius-panel)] border border-line">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-panel">
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} className="border-b border-line px-3 py-2 font-medium text-ink">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="border-b border-line last:border-b-0">
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-3 py-2 align-top text-ink-muted">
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
