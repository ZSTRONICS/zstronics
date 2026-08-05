import { createElement, type ReactElement } from "react";
import { site } from "@/config/site";
import type { ServiceContent } from "@/content/services/types";

/**
 * JSON-LD builders — one `@graph` per page with stable `@id` anchors so
 * Organization can be cross-referenced by Service `provider`, WebSite
 * `publisher`, BlogPosting `author`, etc. (entity resolution for Google
 * AND AI search engines). Builders return plain objects; render them with
 * the <JsonLd> component below. Validate every template in the Rich
 * Results Test + validator.schema.org before launch.
 */

/** Stable entity anchors — never change these once indexed. */
const ORG_ID = `${site.url}/#org`;
const WEBSITE_ID = `${site.url}/#website`;

interface JsonLdNode {
  "@type": string;
  [key: string]: unknown;
}

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
}

/** Absolute URL for an internal path ("/" collapses to the bare origin). */
function absoluteUrl(path: string): string {
  return `${site.url}${path === "/" ? "" : path}`;
}

export interface BreadcrumbItem {
  name: string;
  /** internal path, e.g. "/services/chatbots" */
  path: string;
}

/**
 * BreadcrumbList node (no @context — meant to sit inside a @graph).
 * The last item omits `item`: it IS the current page per Google's spec.
 */
function breadcrumbList(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(i < items.length - 1 ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

/**
 * Site-wide Organization + WebSite graph — render once, in the root layout.
 *
 * Deliberately NO `address` and NO `telephone`: the physical address and
 * phone line are not yet confirmed (see the CONFIRM: markers in
 * src/config/site.ts). Fake/placeholder NAP data is a negative trust
 * signal for local SEO — add a PostalAddress (or upgrade to
 * ProfessionalService) only when the founder confirms real details.
 */
export function orgGraph(): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        description: site.description,
        logo: `${site.url}/opengraph-image`,
        email: site.email,
        sameAs: Object.values(site.social),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

/**
 * Per-service graph: Service + BreadcrumbList + FAQPage.
 *
 * FAQPage: Google retired FAQ rich results for ordinary sites, but the
 * markup still feeds AI search engines (AI Overviews / ChatGPT /
 * Perplexity), so we ship it. HARD RULE: the FAQ content in this markup
 * MUST mirror the FAQ content visibly rendered on the page — markup-only
 * FAQs violate Google's structured-data guidelines. `service.faq` is the
 * single source for both, which keeps them in sync by construction.
 */
export function serviceGraph(service: ServiceContent): JsonLdGraph {
  const url = `${site.url}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.meta.description,
        provider: { "@id": ORG_ID },
        url,
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
      {
        "@type": "FAQPage",
        mainEntity: service.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export interface BlogPostingInput {
  slug: string;
  title: string;
  description: string;
  /** ISO date string, e.g. "2026-08-06" */
  date: string;
}

/** Per-post graph: BlogPosting + BreadcrumbList. */
export function blogPostingGraph({
  slug,
  title,
  description,
  date,
}: BlogPostingInput): JsonLdGraph {
  const url = `${site.url}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: title,
        description,
        datePublished: date,
        url,
        mainEntityOfPage: url,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: title, path: `/blog/${slug}` },
      ]),
    ],
  };
}

/** Standalone BreadcrumbList graph for pages without a richer graph. */
export function breadcrumbGraph(items: BreadcrumbItem[]): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [breadcrumbList(items)],
  };
}

/**
 * Serialize for a <script> tag: escape `<` as < so payload content
 * can never break out of the script element (`</script>` injection) —
 * the Next.js docs recommendation for inline JSON-LD.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Server-component-safe JSON-LD script tag. Plain .ts file, so no JSX —
 * createElement keeps this importable from anywhere without tooling fuss.
 *
 * Usage: <JsonLd data={serviceGraph(service)} />
 */
export function JsonLd({ data }: { data: object }): ReactElement {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: serializeJsonLd(data) },
  });
}
