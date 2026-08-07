import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/meta";
import { blogPostingGraph, JsonLd } from "@/lib/seo/jsonld";
import { getPost, posts } from "@/content/blog";
import { BlogBlocks } from "@/components/pages/BlogBlocks";
import { SectionHeading } from "@/components/ui/SectionHeading";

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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
      <JsonLd
        data={blogPostingGraph({
          slug: post.slug,
          title: post.title,
          description: post.description,
          date: post.date,
        })}
      />
      <SectionHeading
        as="h1"
        eyebrow={
          <span className="tnum">
            {post.date} · {post.readMinutes} min
          </span>
        }
        title={post.title}
        lede={post.description}
      />
      <div className="mt-14">
        <BlogBlocks blocks={post.body} />
      </div>
    </article>
  );
}
