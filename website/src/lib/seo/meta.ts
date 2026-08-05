import type { Metadata } from "next";
import { site } from "@/config/site";

interface BuildMetadataInput {
  title: string;
  description: string;
  /** canonical path, e.g. "/services/n8n-automation" */
  path: string;
  noindex?: boolean;
  ogImagePath?: string;
}

/**
 * Every indexable page gets unique title/description + self-canonical
 * (protects against gclid/utm duplicates). noindex via metadata — never robots.txt.
 */
export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
  ogImagePath,
}: BuildMetadataInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      ...(ogImagePath ? { images: [{ url: ogImagePath, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
