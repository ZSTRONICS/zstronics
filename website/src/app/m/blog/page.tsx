import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { posts } from "@/content/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Automation teardowns with mechanism-level detail and honest trade-offs.",
  path: "/blog",
});

export default function MobileBlogPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow="Blog" title="Teardowns with real numbers" />
      <div className="mt-6 space-y-3">
        {posts.map((post) => (
          <article key={post.slug} className="border border-ink bg-ground p-4">
            <p className="label text-muted">{post.date} · {post.readMinutes} min</p>
            <h2 className="mt-2 text-base font-semibold text-ink">
              <Link href={`/blog/${post.slug}`} className="hover:text-brand">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{post.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
