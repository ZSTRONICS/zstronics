import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/meta";
import { blogPostingGraph, JsonLd } from "@/lib/seo/jsonld";
import { getPost, posts } from "@/content/blog";
import { BlogBlocks } from "@/components/pages/BlogBlocks";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return buildMetadata({
      title: "Post not found",
      description: "The requested blog post does not exist.",
      path: `/blog/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function MobileBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="px-4 py-10">
      <JsonLd
        data={blogPostingGraph({
          slug: post.slug,
          title: post.title,
          description: post.description,
          date: post.date,
        })}
      />
      <p className="mono-label text-ink-subtle">{post.date} · {post.readMinutes} min</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-ink">{post.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">{post.description}</p>
      <div className="mt-6">
        <BlogBlocks blocks={post.body} />
      </div>
    </article>
  );
}
