/**
 * JSON-LD builders — one `@graph` per page with stable `@id` anchors so
 * Organization can be cross-referenced by Service `provider`, WebSite
 * `publisher`, etc. (entity resolution for Google + AI search engines).
 *
 * All business facts come from `site` config — never hardcode NAP data here.
 * Validate output in Google's Rich Results Test + validator.schema.org.
 */
import { createElement, type ReactElement } from "react";
import { site } from "@/config/site";
import { siteFaq } from "@/content/faq";
import type { ServiceContent } from "@/content/services/types";

const SCHEMA_CONTEXT = "https://schema.org";

/** Stable entity anchors — never change these once indexed. */
const ORG_ID = `${site.url}/#org`;
const WEBSITE_ID = `${site.url}/#website`;

type JsonLdNode = Record<string, unknown>;

interface JsonLdGraph {
  "@context": typeof SCHEMA_CONTEXT;
  "@graph": JsonLdNode[];
}

/* ────────────────────────── Organization + WebSite ───────────────────────── */

/**
 * Site-wide graph — render once in the root layout.
 *
 * Deliberately NO `address` and NO `telephone`: neither is confirmed yet
 * (`site.phone` is null, no registered office published). Fake or placeholder
 * NAP data is a negative trust signal for Google's entity reconciliation —
 * add these fields only when the founder confirms real values in site config.
 */
export function orgGraph(): JsonLdGraph {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/opengraph-image`,
        email: site.email,
        // sameAs links drive entity reconciliation in Google + AI search.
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

/* ─────────────────────────────── Breadcrumbs ─────────────────────────────── */

interface BreadcrumbItem {
  name: string;
  /** path relative to site root, e.g. "/services/chatbots" */
  path: string;
}

/** Bare BreadcrumbList node. Last item omits `item` (it is the current page). */
function breadcrumbList(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(i < items.length - 1
        ? { item: `${site.url}${item.path === "/" ? "" : item.path}` }
        : {}),
    })),
  };
}

/** Standalone breadcrumb graph for pages without a richer entity graph. */
export function breadcrumbGraph(items: BreadcrumbItem[]): JsonLdGraph {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [breadcrumbList(items)],
  };
}

/* ──────────────────────────────── /faq page ──────────────────────────────── */

/**
 * Site-wide FAQ graph. `mainEntity` is built from `siteFaq` — the SAME array
 * `FaqPageDoc` renders, so the markup mirrors visible on-page content (a hard
 * Google requirement). Never feed this builder items the page hides.
 */
export function faqPageGraph(): JsonLdGraph {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site.url}/faq#faq`,
        mainEntity: siteFaq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]),
    ],
  };
}

/* ────────────────────────────── Service pages ────────────────────────────── */

/**
 * Per-service graph: Service + BreadcrumbList + FAQPage.
 *
 * FAQPage `mainEntity` is built from `service.faq` — the SAME array the page
 * template renders, so the markup mirrors visible on-page content (a hard
 * Google requirement). Never feed this builder FAQ items the page hides.
 * FAQ rich results are retired for ordinary sites, but the markup still feeds
 * AI search engines (ChatGPT / Perplexity / AI Overviews).
 */
export function serviceGraph(service: ServiceContent): JsonLdGraph {
  const url = `${site.url}/services/${service.slug}`;
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        description: service.meta.description,
        serviceType: service.name,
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
        mainEntity: service.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

/* ─────────────────────────────── Blog posts ──────────────────────────────── */

interface BlogPostingInput {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-08-06" */
  date: string;
}

export function blogPostingGraph({
  slug,
  title,
  description,
  date,
}: BlogPostingInput): JsonLdGraph {
  const url = `${site.url}/blog/${slug}`;
  return {
    "@context": SCHEMA_CONTEXT,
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
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: title, path: `/blog/${slug}` },
      ]),
    ],
  };
}

/* ─────────────────────────── Script serialization ────────────────────────── */

/**
 * Escape every "<" as its JSON unicode escape (u003c with a leading
 * backslash) so payload text can never break out of the script tag —
 * a FAQ answer containing a closing script tag would otherwise
 * terminate the JSON-LD block early.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Server-component-safe `<script type="application/ld+json">` renderer. */
export function JsonLd({ data }: { data: object }): ReactElement {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: serializeJsonLd(data) },
  });
}
