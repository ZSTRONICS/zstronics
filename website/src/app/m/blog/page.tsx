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
      <ul className="mt-10 border-t border-ink">
        {posts.map((post) => (
          <li key={post.slug} className="spec-row">
            <Link
              href={`/blog/${post.slug}`}
              className="group flex min-h-11 flex-col gap-2.5 py-7"
            >
              <p className="label tnum text-muted">
                {post.date} · {post.readMinutes} min
              </p>
              <h2 className="text-h2 font-bold tracking-h2 text-ink transition-colors duration-150 ease-[var(--ease-brand)] group-active:text-brand-deep">
                {post.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft">{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
