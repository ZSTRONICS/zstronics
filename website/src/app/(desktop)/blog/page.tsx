import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { posts } from "@/content/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog — teardown posts with real numbers",
  description:
    "Practical automation teardowns: invoice intake, email triage, SOP conversion, and n8n vs Zapier vs Make with explicit trade-offs.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading
        as="h1"
        eyebrow="Blog"
        title="Teardowns, not thought leadership fog"
        lede="Every post names the mechanism, the trade-offs, and the economics in plain numbers."
      />

      <ul className="mt-10 border-t border-ink">
        {posts.map((post) => (
          <li key={post.slug} className="spec-row">
            <Link
              href={`/blog/${post.slug}`}
              className="group grid gap-1.5 py-6 transition-colors duration-150 ease-[var(--ease-brand)] md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <p className="label tnum text-muted">
                {post.date} · {post.readMinutes} min
              </p>
              <div>
                <h2 className="text-xl font-semibold text-ink transition-colors duration-150 ease-[var(--ease-brand)] group-hover:text-brand group-active:text-brand-deep">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-soft">{post.description}</p>
                <p className="label mt-3 text-muted">{post.tags.join(" · ")}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
