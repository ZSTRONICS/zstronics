import type { MetadataRoute } from "next";
import { site, serviceClusters } from "@/config/site";

const LAUNCH = new Date("2026-08-06");

/**
 * All indexable routes. Excludes /m (dynamic-serving mirror), /thank-you,
 * /lp/* (noindex), /api. Blog slugs listed statically to avoid importing
 * content at config time — keep in sync with src/content/blog/index.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const core = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.9 },
    { path: "/industries", priority: 0.85 },
    { path: "/pricing", priority: 0.9 },
    { path: "/faq", priority: 0.7 },
    { path: "/process", priority: 0.8 },
    { path: "/work", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/audit", priority: 0.9 },
    { path: "/contact", priority: 0.7 },
    { path: "/book", priority: 0.6 },
    { path: "/blog", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  const services = serviceClusters.flatMap((c) =>
    c.services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.85 })),
  );

  const blog = [
    "invoice-intake-teardown",
    "email-triage-build",
    "sop-checklists-teardown",
    "n8n-vs-zapier-vs-make",
  ].map((slug) => ({ path: `/blog/${slug}`, priority: 0.6 }));

  return [...core, ...services, ...blog].map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified: LAUNCH,
    changeFrequency: path.startsWith("/blog") ? "monthly" : "weekly",
    priority,
  }));
}
