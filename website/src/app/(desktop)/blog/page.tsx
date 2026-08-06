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

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-5">
            <p className="mono-label text-ink-subtle">{post.date} · {post.readMinutes} min</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">
              <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{post.description}</p>
            <p className="mono-label mt-3 text-ink-subtle">{post.tags.join(" · ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
