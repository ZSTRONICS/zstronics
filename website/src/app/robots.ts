import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * AEO policy: AI crawlers explicitly ALLOWED — an AI agency that blocks AI
 * search engines is a walking contradiction (and a documented competitor
 * anti-pattern). /thank-you and /lp/* are noindexed via metadata, not here.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
