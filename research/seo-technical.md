# ZSTronics — Technical SEO + Security Research (Next.js 15 App Router)

Research date: 2026-08-06. Target: AI automation agency site, Google-SEO-ready and ad-campaign-ready from day 1.

---

## 1. Next.js 15 App Router SEO

### 1.1 Metadata API — root layout defaults

Every layout/page can export a static `metadata` object or a dynamic `generateMetadata` function. Next.js merges metadata down the tree (deepest segment wins per-key), dedupes tags, and streams them into `<head>`. Set global defaults ONCE in `app/layout.tsx`:

```tsx
// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  // metadataBase is REQUIRED for absolute OG/canonical URLs to resolve correctly
  metadataBase: new URL("https://zstronics.com"),
  title: {
    default: "ZSTronics — AI Automation Agency",
    template: "%s | ZSTronics", // child pages set only their own part
  },
  description:
    "ZSTronics builds AI automation systems for businesses: chatbots, workflow automation, and custom AI integrations.",
  applicationName: "ZSTronics",
  keywords: ["AI automation agency", "AI chatbots", "workflow automation"],
  authors: [{ name: "ZSTronics" }],
  creator: "ZSTronics",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zstronics.com",
    siteName: "ZSTronics",
    title: "ZSTronics — AI Automation Agency",
    description: "AI automation systems that save your team hours every week.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZSTronics" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZSTronics — AI Automation Agency",
    description: "AI automation systems that save your team hours every week.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/" }, // resolved against metadataBase
};
```

Key rules:

- **Static pages** (home, about, pricing, contact): export `const metadata`.
- **Dynamic pages** (service detail, case studies, blog): export `generateMetadata`.
- File-based metadata (`opengraph-image.tsx`, `icon.tsx`, `sitemap.ts`, `robots.ts`) beats config-based metadata in the same segment.
- Per-page `title` only needs the page part thanks to the `template`.
- Since Next.js 15, viewport-related values moved out of `metadata` into a separate `viewport`/`generateViewport` export — do not put `themeColor`/`viewport` in `metadata`.

### 1.2 generateMetadata for dynamic routes

`params` is a Promise in Next.js 15 — await it. Deduplicate the data fetch with React `cache()` so page + metadata don't double-fetch:

```tsx
// app/services/[slug]/page.tsx
import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const getService = cache(async (slug: string) => {
  return services.find((s) => s.slug === slug); // local data or CMS fetch
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,               // becomes "AI Chatbots | ZSTronics"
    description: service.metaDescription, // 150-160 chars, includes primary keyword
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: `/services/${slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  // ...
}
```

For a small agency site, also export `generateStaticParams` so all service pages are statically generated (best LCP + crawlability).

### 1.3 sitemap.ts

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";

const BASE = "https://zstronics.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/about", "/contact", "/case-studies"].map(
    (path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: s.updatedAt ?? new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9, // money pages
  }));

  return [...staticRoutes, ...serviceRoutes];
}
```

Serves at `/sitemap.xml` automatically. Submit it in Google Search Console on launch day. `sitemap()` can be async if data comes from a CMS.

### 1.4 robots.ts

```ts
// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you"], // don't index conversion/thank-you pages
      },
      // 2026 practice: explicitly allow AI crawlers — AI search referrals matter
      // for a company selling AI services (also a credibility signal).
      { userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"], allow: "/" },
    ],
    sitemap: "https://zstronics.com/sitemap.xml",
  };
}
```

Important: `robots.txt` disallow does NOT de-index a page — use `robots: { index: false }` metadata (renders `noindex`) on thank-you pages and let them stay crawlable, or Google may still index disallowed URLs from external links.

### 1.5 Canonical URLs

- Set `metadataBase` once; then `alternates: { canonical: "/path" }` per page resolves to an absolute URL.
- Every indexable page should self-canonicalize — protects against `?utm_source=...` / `?gclid=...` duplicate-content dilution from ad campaigns (critical for ad-heavy sites).
- Enforce ONE host + scheme at the edge: redirect `www` → apex (or vice versa) and http → https in middleware or at the DNS/host level (Vercel does this automatically for assigned domains).
- Landing-page variants for ads (`/lp/ai-automation`) that duplicate organic pages should either canonical to the organic page or be `noindex` — do not let Google index near-duplicates.

### 1.6 OG image generation with ImageResponse

File convention: `opengraph-image.tsx` in any route segment auto-generates the image, the `<meta property="og:image">` tag, and correct sizing metadata.

```tsx
// app/opengraph-image.tsx  (also create twitter-image.tsx or let OG be reused)
import { ImageResponse } from "next/og";

export const runtime = "edge"; // fast, no cold-start penalty on Vercel
export const alt = "ZSTronics — AI Automation Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0a0a1a 0%, #1a1040 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700 }}>ZSTronics</div>
        <div style={{ fontSize: 32, marginTop: 24, color: "#a5b4fc" }}>
          AI Automation That Pays For Itself
        </div>
      </div>
    ),
    { ...size }
  );
}
```

Dynamic per-service OG images: put `opengraph-image.tsx` in `app/services/[slug]/` and read `params` to render the service name. Notes:

- `ImageResponse` supports a subset of CSS (flexbox, no grid); powered by Satori.
- Custom fonts: fetch the font file as ArrayBuffer and pass in `fonts: [...]` option.
- Keep OG images 1200x630, < 300KB equivalent; static generation happens at build time for static segments — zero runtime cost.

---

## 2. JSON-LD Structured Data for a B2B Service Agency

### 2.1 Implementation pattern (App Router)

Render JSON-LD in a Server Component as a `<script type="application/ld+json">`. Sanitize `<` to prevent script-tag breakout (Next.js docs recommendation):

```tsx
// components/JsonLd.tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
```

Place graphs on the pages they describe. Combining multiple entities in one `@graph` with stable `@id` anchors is the cleanest 2026 practice — it lets you cross-reference entities (Organization referenced by Service `provider`, WebSite `publisher`, etc.) and helps AI search engines resolve the entity.

### 2.2 Organization + WebSite (site-wide, in root layout)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://zstronics.com/#organization",
      "name": "ZSTronics",
      "url": "https://zstronics.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://zstronics.com/logo.png",
        "width": 512,
        "height": 512
      },
      "description": "AI automation agency building chatbots, workflow automation, and custom AI integrations for businesses.",
      "email": "hello@zstronics.com",
      "foundingDate": "2026",
      "sameAs": [
        "https://www.linkedin.com/company/zstronics",
        "https://x.com/zstronics",
        "https://github.com/zstronics"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "email": "hello@zstronics.com",
        "availableLanguage": ["English"]
      },
      "knowsAbout": [
        "Artificial Intelligence",
        "Business Process Automation",
        "AI Chatbots",
        "Workflow Automation",
        "Large Language Models"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://zstronics.com/#website",
      "url": "https://zstronics.com",
      "name": "ZSTronics",
      "publisher": { "@id": "https://zstronics.com/#organization" },
      "inLanguage": "en-US"
    }
  ]
}
```

Notes: only add `potentialAction` (SearchAction / sitelinks searchbox) if the site actually has search. `sameAs` links are heavily used for entity reconciliation by both Google and AI search engines — fill them all in.

### 2.3 ProfessionalService (if there's a physical presence / service area)

`ProfessionalService` is a `LocalBusiness` subtype. Use it INSTEAD of plain `Organization` only if you want local/service-area signals (address or `areaServed`); otherwise Organization alone is fine. A common hybrid: `"@type": ["Organization", "ProfessionalService"]`.

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://zstronics.com/#business",
  "name": "ZSTronics",
  "url": "https://zstronics.com",
  "image": "https://zstronics.com/og-default.png",
  "priceRange": "$$",
  "telephone": "+92-300-0000000",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Karachi",
    "addressCountry": "PK"
  },
  "areaServed": [
    { "@type": "Country", "name": "United States" },
    { "@type": "Country", "name": "United Kingdom" },
    { "@type": "Country", "name": "United Arab Emirates" },
    { "@type": "Country", "name": "Pakistan" }
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  "parentOrganization": { "@id": "https://zstronics.com/#organization" }
}
```

Only include fields you can defend (real address, real phone). Fake NAP data is a negative trust signal.

### 2.4 Service (one per service page)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://zstronics.com/services/ai-chatbots#service",
  "name": "AI Chatbot Development",
  "serviceType": "AI Chatbot Development",
  "description": "Custom AI chatbots for lead qualification, customer support, and sales — integrated with WhatsApp, your website, and your CRM.",
  "provider": { "@id": "https://zstronics.com/#organization" },
  "areaServed": { "@type": "Country", "name": "United States" },
  "url": "https://zstronics.com/services/ai-chatbots",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "AI Chatbot Packages",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "Website AI Chatbot" }
      },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "WhatsApp AI Assistant" }
      }
    ]
  }
}
```

`Service` has no rich result of its own, but it feeds Google's entity understanding and AI-search answers ("agencies that build AI chatbots"). Avoid `Product`+`Offer` with prices unless prices are actually shown on the page.

### 2.5 FAQPage

Reality check (2026): Google retired FAQ rich results for ordinary sites (restricted to authoritative health/gov sites since Aug 2023, with reports of full retirement in 2026). **Still ship FAQPage markup**: it costs nothing, remains valid schema, and is consumed by AI search engines (ChatGPT/Perplexity/AI Overviews) which now drive meaningful B2B discovery. Just don't expect the accordion SERP treatment.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does AI automation cost for a small business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most ZSTronics projects range from $2,000 for a single-workflow automation to $15,000+ for full AI chatbot and CRM integration. We scope a fixed price after a free audit."
      }
    },
    {
      "@type": "Question",
      "name": "How long does implementation take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simple automations ship in 1-2 weeks. Custom AI chatbots with integrations typically take 3-6 weeks from kickoff to launch."
      }
    }
  ]
}
```

Rule: FAQ content in the markup MUST be visible on the page.

### 2.6 BreadcrumbList (every non-home page)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://zstronics.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://zstronics.com/services" },
    { "@type": "ListItem", "position": 3, "name": "AI Chatbot Development" }
  ]
}
```

Last item omits `item` (it's the current page). Breadcrumb rich results are still fully live and replace the raw URL in SERPs. Generate this from the route programmatically.

### 2.7 Validation

- Test every template in Google's Rich Results Test (search.google.com/test/rich-results) and Schema.org validator (validator.schema.org).
- Monitor Search Console → Enhancements after launch.

---

## 3. Core Web Vitals — 2026 Targets

### 3.1 Thresholds (unchanged core trio, INP replaced FID in March 2024)

| Metric | Good | Needs improvement | Poor | Measures |
|---|---|---|---|---|
| **LCP** | ≤ 2.5s | 2.5–4.0s | > 4.0s | Load of largest above-fold element |
| **INP** | ≤ 200ms | 200–500ms | > 500ms | Worst-case interaction latency (full page life) |
| **CLS** | ≤ 0.1 | 0.1–0.25 | > 0.25 | Unexpected layout shift |

Assessed at the 75th percentile of real-user (CrUF/CrUX) data, mobile and desktop separately. INP is the most-failed vital in 2026 (~43% of sites fail 200ms) — and it's the one animation-heavy sites break first. Google Ads also cares: slow landing pages lower landing page experience → lower Quality Score → higher CPC.

Practical internal targets for a new build (leave headroom): LCP ≤ 1.8s, INP ≤ 150ms, CLS ≤ 0.05, plus TTFB ≤ 0.8s and total JS < 300KB gzipped on landing pages.

### 3.2 Keeping vitals green on an animation-heavy site

**LCP**
- Hero: render text + background as static Server Component HTML first; animations enhance, never gate, first paint. No "loading/intro" screens, no opacity-0-until-JS hero (a hero hidden until Framer Motion hydrates = LCP disaster; use CSS animations for the initial hero reveal, JS animation for everything after).
- `next/image` with `priority` on the LCP image; AVIF/WebP; preload the hero font.
- Fonts: `next/font` (self-hosted, zero layout-shift, `display: swap` automatic). Max 2 families / 4 weights.
- Static generation (SSG) for all marketing pages → TTFB is CDN-fast.

**INP**
- Animate ONLY `transform` and `opacity` (compositor-only — off the main thread). Never animate width/height/top/left/margin/box-shadow.
- Keep animation libraries out of the critical bundle: `next/dynamic` import for below-fold animated sections; prefer CSS/WAAPI or lightweight libs (Motion One ~5KB) over full GSAP+plugins where possible.
- Scroll-linked effects: use IntersectionObserver + CSS, or the native CSS `animation-timeline: scroll()`/`view()` (Chrome + Firefox support in 2026) instead of scroll listeners running JS per frame.
- Break long tasks (< 50ms chunks); `startTransition` for non-urgent state; debounce pointer handlers; avoid re-rendering big React trees on hover/scroll (keep animated components leaf-level, use refs not state for per-frame values).
- `will-change: transform` sparingly and remove after animation (each promoted layer costs GPU memory).

**CLS**
- Explicit `width`/`height` (or aspect-ratio) on ALL images/videos/embeds.
- Reserve space for anything async (testimonials carousel, chat widget button) with min-height.
- Entry animations must be transform-based (translate/scale), which don't count as layout shift; a slide-in that changes layout position does.
- Cookie/consent banner: `position: fixed` overlay, never one that pushes content down.

**Accessibility + vitals together**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Measurement loop**
- Lab: Lighthouse CI / PageSpeed Insights on every deploy; `next build` bundle analyzer budget.
- Field: enable Vercel Speed Insights or send `web-vitals` library data to GA4; CrUX takes 28 days to populate — field data is what ranks you.

---

## 4. Ad-Campaign Landing Readiness

### 4.1 What Google Ads landing page experience / Quality Score requires

Quality Score = expected CTR + ad relevance + **landing page experience**. Landing page experience factors (Google's documented criteria):

1. **Relevant, original content** — page H1/copy must mirror the ad's promise and keyword ("AI automation for real estate" ad → page says exactly that above the fold). Message match is the single biggest lever.
2. **Transparency & trustworthiness** — real business info: physical/contact info in footer, privacy policy, terms of service pages (REQUIRED before running ads; Google Ads disapproves destinations without a privacy policy when collecting personal data), clear explanation of what you do before asking for the form fill.
3. **Easy navigation** — obvious single CTA, working mobile layout, no interstitials/popups blocking content, fast back-button behavior.
4. **Load speed & mobile-friendliness** — Core Web Vitals (section 3). Mobile speed is weighted heavily.

Build implications for ZSTronics:
- Dedicated `/lp/[campaign]` landing pages: same design system, stripped nav (logo + CTA only), keyword-matched H1, social proof, one form. `noindex` these or canonical to the organic equivalent.
- `/privacy-policy` and `/terms` are day-1 requirements, not afterthoughts (Meta ads also require the privacy policy URL).
- Thank-you page at a distinct URL (`/thank-you`) — cleanest conversion trigger — marked `noindex`.

### 4.2 Tracking stack (GTM + GA4 + Google Ads + Meta Pixel), privacy-sane

**Architecture: everything through Google Tag Manager.** One GTM container; GA4 config tag, Google Ads conversion tag, and Meta Pixel all live in GTM — never hardcode pixels. Next.js integration via `@next/third-parties` (lazy, performance-optimized):

```tsx
// app/layout.tsx
import { GoogleTagManager } from "@next/third-parties/google";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-XXXXXXX" />
      <body>{children}</body>
    </html>
  );
}
```

**Consent Mode v2 (required for EEA/UK traffic; sane default everywhere).** Set default consent DENIED before GTM loads, then update on banner accept. v2 adds `ad_user_data` and `ad_personalization` to the original `ad_storage`/`analytics_storage`:

```tsx
// Inline script rendered BEFORE the GTM snippet (e.g. next/script strategy="beforeInteractive")
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  wait_for_update: 500,
});
// On user accepting the cookie banner:
gtag("consent", "update", {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
});
```

With "Advanced" consent mode, Google tags send cookieless pings when consent is denied and Google models conversions (recovers ~15–25% of attribution). A CMP (e.g., Cookiebot, or a self-built banner writing to `dataLayer`) drives the update call. As of the April 2026 Google update, Consent Mode v2 is a hard requirement for accurate GA4→Google Ads conversion flow for EEA/UK; behavioral-modeling thresholds got stricter (needs ~700 ad clicks/7 days per country to model).

**Conversion events to wire (via GTM dataLayer pushes):**

```ts
// After successful contact form submit (client-side, after server action resolves)
window.dataLayer?.push({
  event: "generate_lead",
  form_name: "contact",
  value: 0, currency: "USD",
});
// WhatsApp click
window.dataLayer?.push({ event: "whatsapp_click", link_url: waHref });
// Call click
window.dataLayer?.push({ event: "phone_click" });
```

Map in GTM: `generate_lead` → GA4 event (mark as key event) + Google Ads conversion + Meta Pixel `Lead`. Import GA4 key events into Google Ads OR use the direct Google Ads conversion tag (direct tag = faster attribution, preferred for bidding). Fire conversions on the thank-you page view as a backup trigger.

**Enhanced Conversions** (Google) and **Advanced Matching** (Meta): pass hashed email/phone from the lead form with the conversion — recovers 5–30% of attribution lost to cookie blocking. Enable "Enhanced conversions" in the Google Ads tag settings in GTM (reads email from dataLayer variable); for Meta, pass `em`/`ph` (SHA-256) in the pixel's advanced matching parameters. Only send after consent granted.

**Privacy-sane checklist:**
- Default-deny consent; no marketing cookies before opt-in for EU visitors (can geo-gate the banner: strict for EEA/UK, lighter elsewhere).
- IP anonymization is automatic in GA4; turn OFF Google Signals unless remarketing lists are needed.
- Privacy policy discloses: GA4, Google Ads, Meta Pixel, WhatsApp click-out, form data handling, retention.
- Meta Pixel: consider Conversions API (server-side via a GTM server container or direct API call from the form's server action) later; client pixel + consent gating is acceptable at launch.
- Do not put PII in URLs (GA4 will reject/flag); hash all PII sent for matching.

### 4.3 UTM + click-ID hygiene

- All ad URLs carry UTMs; Google auto-tagging (`gclid`) ON; Meta adds `fbclid`.
- Self-canonical tags (section 1.5) prevent parameter-duplication SEO damage.
- Ensure middleware/redirects preserve query strings (a redirect that drops `gclid` kills attribution).

---

## 5. Security Hardening (Next.js 15)

### 5.1 Security headers

Static headers in `next.config.ts`; CSP (needs a per-request nonce) in middleware.

```ts
// next.config.ts
import type { NextConfig } from "next";

const securityHeaders = [
  // HSTS: 2 years, subdomains, preload (submit to hstspreload.org after verifying HTTPS-everywhere)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Legacy but harmless; CSP frame-ancestors is the modern control
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false, // remove X-Powered-By: Next.js
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};
export default nextConfig;
```

**CSP with nonce via middleware** (required because GTM/GA/Meta scripts must be allowlisted):

```ts
// middleware.ts
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = [
    `default-src 'self'`,
    // strict-dynamic lets nonce'd scripts (GTM) load their own children (GA4, Ads, Meta)
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https: 'unsafe-inline'`, // unsafe-inline ignored by modern browsers when nonce present (fallback for old ones)
    `style-src 'self' 'unsafe-inline'`, // Next inline styles; tighten later if possible
    `img-src 'self' blob: data: https://www.googletagmanager.com https://www.google-analytics.com https://www.facebook.com`,
    `font-src 'self'`,
    `connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.facebook.com https://challenges.cloudflare.com`,
    `frame-src https://challenges.cloudflare.com https://td.doubleclick.net https://www.googletagmanager.com`,
    `frame-ancestors 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `upgrade-insecure-requests`,
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    { source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
```

Caveats and rollout plan:
- Nonce-based CSP forces dynamic rendering of pages it applies to (nonce is per-request). For a mostly-static marketing site, the pragmatic 2026 options are: (a) ship the strict header WITHOUT nonce using an allowlist (`script-src 'self' https://www.googletagmanager.com ...`) so pages stay static, or (b) accept dynamic rendering on Vercel's CDN (still fast). Option (a) is the usual agency-site choice.
- Deploy as `Content-Security-Policy-Report-Only` for the first week with a `report-to` endpoint, review violations (GTM-injected tags are the usual offenders), then enforce.
- Read nonce in server components via `headers()` → `x-nonce` and pass to `<Script nonce={nonce}>` when using the nonce approach.
- Keep Next.js patched: the March 2025 middleware auth-bypass CVE (CVE-2025-29927, `x-middleware-subrequest` header spoofing) is the reminder that middleware-only auth checks are insufficient — always re-verify auth/rate limits inside the route handler or server action itself, and stay on latest 15.x.

### 5.2 Rate limiting WITHOUT external services (in-memory sliding window per IP)

Honest constraint: in-memory state only works per-process. Fine for a single VPS/Node server or low-traffic Vercel deployment (limits are per warm lambda — still stops bursts from one bot). For serverless correctness across instances, use Upstash (5.3).

```ts
// lib/rate-limit.ts — dependency-free sliding window log, per IP
type Entry = { timestamps: number[] };

const store = new Map<string, Entry>();
const WINDOW_MS = 60_000;
const MAX_STORE = 10_000; // memory cap

export function rateLimit(
  ip: string,
  { limit = 5, windowMs = WINDOW_MS }: { limit?: number; windowMs?: number } = {}
): { success: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const entry = store.get(ip) ?? { timestamps: [] };

  // drop timestamps outside the window (the "slide")
  entry.timestamps = entry.timestamps.filter((t) => now - t < windowMs);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0];
    store.set(ip, entry);
    return {
      success: false,
      remaining: 0,
      retryAfterSec: Math.ceil((oldest + windowMs - now) / 1000),
    };
  }

  entry.timestamps.push(now);
  store.set(ip, entry);

  // opportunistic cleanup so the Map can't grow unbounded
  if (store.size > MAX_STORE) {
    for (const [key, val] of store) {
      if (val.timestamps.every((t) => now - t >= windowMs)) store.delete(key);
      if (store.size <= MAX_STORE / 2) break;
    }
  }
  return { success: true, remaining: limit - entry.timestamps.length, retryAfterSec: 0 };
}

export function getClientIp(headers: Headers): string {
  // Vercel/most proxies: first entry of x-forwarded-for; Cloudflare: cf-connecting-ip
  return (
    headers.get("cf-connecting-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}
```

Usage in a **server action** (Next 15 — actions are POST endpoints; rate limit them like any API):

```ts
// app/contact/actions.ts
"use server";
import { headers } from "next/headers";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function submitContact(prevState: unknown, formData: FormData) {
  const hdrs = await headers();
  const ip = getClientIp(hdrs);

  const { success, retryAfterSec } = rateLimit(ip, { limit: 3, windowMs: 60_000 });
  if (!success) {
    return { ok: false, error: `Too many requests. Try again in ${retryAfterSec}s.` };
  }
  // ... validate (zod), verify Turnstile, honeypot, then send email/store lead
}
```

Usage in a **route handler**:

```ts
// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const { success, retryAfterSec } = rateLimit(getClientIp(req.headers), { limit: 3 });
  if (!success) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
    );
  }
  // ...
}
```

Notes: never trust `x-forwarded-for` blindly on self-hosted (spoofable unless your proxy overwrites it — configure Nginx/Caddy to set it). Return 429 + `Retry-After`. Layer limits: 3/min on contact form, 30/min general API.

### 5.3 Upstash option (correct across serverless instances)

```ts
// lib/upstash-limit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const contactLimiter = new Ratelimit({
  redis: Redis.fromEnv(), // UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
  limiter: Ratelimit.slidingWindow(3, "60 s"),
  analytics: true,
  prefix: "rl:contact",
});

// in the server action:
// const { success, reset } = await contactLimiter.limit(ip);
```

Free tier (500K commands/month) is far more than an agency site needs. Works from Edge middleware too. Recommended pattern: keep the in-memory limiter as a zero-dependency fallback, switch to Upstash by env flag when deploying serverless.

### 5.4 Contact form bot/spam protection — layered

**Layer 1 — Honeypot** (catches dumb bots, zero UX cost):

```tsx
// In the form (visually hidden, NOT display:none on the input for smarter bots — offscreen)
<div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
  <label htmlFor="company_website">Company Website</label>
  <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
</div>
```

```ts
// server action
if (formData.get("company_website")) {
  return { ok: true }; // silently "succeed" — don't teach the bot
}
```

Name the field something enticing (`website`, `phone2`) — never "honeypot".

**Layer 2 — Time trap** (humans take > 3s to fill a form):

```tsx
// Render timestamp when the form mounts (or sign it server-side to prevent tampering)
<input type="hidden" name="form_ts" value={Date.now()} />
```

```ts
const elapsed = Date.now() - Number(formData.get("form_ts"));
if (elapsed < 3000) return { ok: true }; // silent drop: submitted too fast = bot
if (elapsed > 60 * 60 * 1000) return { ok: false, error: "Form expired, please retry." };
```

Harden by HMAC-signing the timestamp server-side so bots can't backdate it.

**Layer 3 — Cloudflare Turnstile** (free, privacy-friendly, no image puzzles; the 2026 default over reCAPTCHA which has GDPR baggage):

```tsx
// components/Turnstile.tsx (client component)
"use client";
import Script from "next/script";

export function Turnstile() {
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div
        className="cf-turnstile"
        data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        data-theme="auto"
        data-size="flexible"
      />
    </>
  );
}
```

```ts
// server action — verification is MANDATORY server-side
async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: ip,
    }),
  });
  const data = await res.json();
  return data.success === true;
}

// in submitContact, after honeypot + time trap + rate limit:
const token = formData.get("cf-turnstile-response") as string;
if (!token || !(await verifyTurnstile(token, ip))) {
  return { ok: false, error: "Verification failed. Please try again." };
}
```

Add `https://challenges.cloudflare.com` to CSP `script-src`, `frame-src`, `connect-src` (already in the CSP above). Widget mode "managed" is invisible for most humans. Tokens are single-use and expire in 300s.

**Full defense order in the server action:** rate limit → honeypot → time trap → zod validation → Turnstile siteverify → process lead. Also validate/escape everything before putting it into email templates (email header injection: strip `\n`/`\r` from subject/name fields).

### 5.5 Misc hardening checklist

- Zod-validate every server action input; server actions in Next 15 get dead-code-eliminated IDs, but treat every action as a public endpoint.
- Secrets only in env vars; only `NEXT_PUBLIC_*` reaches the client — double-check Turnstile SECRET, SMTP creds, WhatsApp tokens are not prefixed.
- `poweredByHeader: false`; no stack traces to client (custom `error.tsx`).
- Dependabot/`npm audit` in CI; pin Next.js and patch promptly (see CVE-2025-29927 lesson).
- If self-hosting: put Cloudflare in front (free WAF, DDoS, bot score) — complements app-level limits.

---

## 6. WhatsApp Integration

### 6.1 wa.me click-to-chat link format

```
https://wa.me/<E164-number-no-plus-no-zeros>?text=<URL-encoded-message>
```

Rules: full international number, omit `+`, `00`, leading `0`, brackets, dashes. Example for a Pakistani number +92 300 1234567:

```
https://wa.me/923001234567?text=Hi%20ZSTronics%2C%20I%27m%20interested%20in%20AI%20automation%20for%20my%20business.
```

- Prefill only text; user must still press send (no auto-send — by design).
- Equivalent long form: `https://api.whatsapp.com/send?phone=923001234567&text=...` (wa.me is the canonical short domain).
- Opens app on mobile, WhatsApp Web/Desktop on desktop.

```tsx
// lib/whatsapp.ts
export function waLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// Per-page context in the prefill = better lead qualification + attribution:
waLink("923001234567", "Hi ZSTronics! I'm interested in AI Chatbot Development. (via zstronics.com/services/ai-chatbots)");
```

### 6.2 Click-to-chat button pattern (with tracking)

```tsx
"use client";

export function WhatsAppButton({ source }: { source: string }) {
  const href = waLink(
    process.env.NEXT_PUBLIC_WA_NUMBER!,
    `Hi ZSTronics! I'd like to discuss AI automation. (via ${source})`
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() =>
        window.dataLayer?.push({ event: "whatsapp_click", wa_source: source })
      }
    >
      {/* inline WhatsApp SVG — do not load an external icon font for one icon */}
      WhatsApp Us
    </a>
  );
}
```

- Track `whatsapp_click` as a GA4 key event AND a Google Ads conversion (it's a legitimate lead action for click-to-chat businesses).
- Floating button: fixed bottom-right, ~56px, loaded with the page (it's tiny) but keep it from shifting layout (CLS) and give it a real accessible name.
- QR code variant for print/cards: wa.me links convert directly to QR.

### 6.3 WhatsApp Business API basics (for the agency itself AND as a service to sell)

Two tiers:
1. **WhatsApp Business App** (free, phone-based) — fine for ZSTronics' own lead intake at launch. Business profile, catalog, quick replies, away messages. Limitation: one number, up to 4-5 linked devices, no API automation.
2. **WhatsApp Business Platform (Cloud API)** — Meta-hosted API for programmatic messaging; needed for AI chatbot integrations (which is literally a ZSTronics service offering).

Cloud API essentials (2026):
- **Access**: free to use the API itself; you pay per message. Sign up via Meta Business Suite → developers.facebook.com app → WhatsApp product; verify the business; register a dedicated phone number (can't be simultaneously used in the consumer app). Or go through a BSP (Twilio, 360dialog, WATI, etc.) which wraps the API.
- **Pricing model**: since July 1, 2025, per-MESSAGE pricing (replaced conversation-based). Template messages billed by category and recipient country: Marketing (most expensive, ~$0.01–$0.14), Utility, Authentication (both ~80-90% cheaper). 2026 additions: max-price bidding for marketing messages; Meta's AI agent products moving to token-based pricing (Aug 2026).
- **24-hour customer service window**: when a user messages you, you can reply free-form (and free of template charges) for 24h. Outside the window you MUST use pre-approved template messages.
- **Click-to-WhatsApp ads (CTWA)**: user starts chat from a Meta ad → 72-hour free messaging window (all messages free, including business-initiated). CTWA + AI chatbot auto-qualification is a strong offer for clients.
- **Webhooks**: incoming messages hit your webhook endpoint (e.g., a Next.js route handler at `/api/whatsapp/webhook` with the verify-token handshake GET + signed POST payloads verified via `X-Hub-Signature-256`). This is where an AI bot (LLM call → send reply via `POST /<phone-number-id>/messages`) plugs in.
- **Message send example**:

```ts
await fetch(`https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    messaging_product: "whatsapp",
    to: "15551234567",
    type: "text",
    text: { body: "Thanks for reaching out! An engineer will reply within the hour." },
  }),
});
```

- **Opt-in requirement**: business-initiated (template) messages require prior user opt-in; violations hurt quality rating and can throttle the number.
- Launch recommendation: wa.me links + Business App now; move the number to Cloud API when building the AI-assistant showcase (eating your own dog food is a sales asset).

---

## Day-1 Launch Checklist (condensed)

1. `metadataBase`, title template, per-page metadata + canonicals; `sitemap.ts` + `robots.ts`; OG images via `ImageResponse`.
2. JSON-LD: Organization+WebSite in root layout; Service + BreadcrumbList + FAQPage per service page. Validate in Rich Results Test.
3. All marketing pages SSG; hero renders without JS; animations transform/opacity-only + dynamic-imported; `prefers-reduced-motion` respected. Budgets: LCP ≤ 1.8s, INP ≤ 150ms, CLS ≤ 0.05.
4. GTM + GA4 + Google Ads tag + Meta Pixel via GTM; Consent Mode v2 default-deny; `generate_lead`, `whatsapp_click` conversions; privacy policy + terms pages live; thank-you page `noindex`.
5. Security headers in `next.config.ts`; CSP report-only → enforce; contact form: rate limit → honeypot → time trap → zod → Turnstile siteverify; Upstash flag for serverless.
6. wa.me deep links with per-page prefill + dataLayer tracking; Business App now, Cloud API when the AI-assistant demo ships.
7. Verify domain in Google Search Console + Bing Webmaster Tools, submit sitemap, request indexing of money pages on launch day.

---

## Sources

- [Next.js SEO & Metadata API Guide 2026 — Next.js Launchpad](https://nextjslaunchpad.com/article/nextjs-seo-metadata-api-sitemaps-json-ld-og-images)
- [Next.js SEO with App Router: generateMetadata, Sitemap, Robots.ts — seo.yatna.ai](https://seo.yatna.ai/seo-academy/nextjs-seo-app-router-guide/)
- [Next.js 15 SEO: Complete Guide — Digital Applied](https://www.digitalapplied.com/blog/nextjs-seo-guide)
- [Next.js SEO Best Practices (2026) — TechSEO Insights](https://www.seotech.app/blog/nextjs-seo-best-practices)
- [Core Web Vitals 2026: INP, LCP & CLS Optimization — Digital Applied](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)
- [What Are the Core Web Vitals? (2026) — corewebvitals.io](https://www.corewebvitals.io/core-web-vitals)
- [Core Web Vitals 2026 — crawlvision.com](https://crawlvision.com/blog/core-web-vitals-2026-seo-guide/)
- [Guides: Content Security Policy — Next.js docs](https://nextjs.org/docs/app/guides/content-security-policy)
- [HTTP Security Headers in 2026 — AppSec Brief](https://appsecbrief.com/articles/http-security-headers-guide-2026/)
- [HTTP Security Headers in 2026 — CODERCOPS](https://blog.codercops.com/blog/http-security-headers-csp-hsts-2026)
- [Using Next.js security headers — LogRocket](https://blog.logrocket.com/using-next-js-security-headers/)
- [Google Ads Conversion Tracking Setup 2026 (GA4 + Enhanced Conversions + Consent Mode) — Groas](https://www.groas.com/post/google-ads-conversion-tracking-setup-2026-the-complete-guide-ga4-enhanced-conversions-consent-mode)
- [GA4 Update April 2026 — Groas](https://www.groas.com/post/ga4-update-april-2026-what-changed-google-ads-conversion-tracking-fix)
- [Google Consent Mode v2 impact — cookie-script.com](https://cookie-script.com/guides/how-google-consent-mode-v2-impact-revenue)
- [Structured Data SEO 2026: Rich Results Guide — Digital Applied](https://www.digitalapplied.com/blog/structured-data-seo-2026-rich-results-guide)
- [JSON-LD Schema Markup Implementation Guide — SEO Strategy Ltd](https://www.seostrategy.co.uk/schema-structured-data/json-ld-guide/)
- [Schema.org for Businesses — dbeta.co.uk](https://www.dbeta.co.uk/blog/schema-org-for-businesses-practical-implementation-guide.html)
- [How to Integrate Cloudflare Turnstile in Next.js 15 — hellokellyco.com](https://hellokellyco.com/blog/cloudflare-turnstile-nextjs-15)
- [Contact Form Spam Prevention — Turnstile vs hCaptcha vs Honeypot — aidxn.com](https://aidxn.com/blog/contact-form-spam-prevention-hcaptcha-turnstile-2026/)
- [Protect your forms from spam and abuse — Cloudflare docs](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/)
- [Rate Limiting Next.js API Routes using Upstash Redis — Upstash Blog](https://upstash.com/blog/nextjs-ratelimiting)
- [Rate Limiting Next.js API Routes: In-Memory, Redis — DEV Community](https://dev.to/whoffagents/rate-limiting-nextjs-api-routes-in-memory-redis-and-plan-based-limits-5coo)
- [WhatsApp Business API pricing model 2026/2027 — SleekFlow](https://sleekflow.io/en-us/blog/whatsapp-business-price)
- [WhatsApp Business API Pricing 2026 — Blueticks](https://blueticks.co/blog/whatsapp-business-api-pricing-2026)
- [WhatsApp Cloud API Setup & Cost Guide (2026) — Chatarmin](https://chatarmin.com/en/blog/whatsapp-cloudapi)
- [WhatsApp Business API Complete Guide 2026 — Spur](https://www.spurnow.com/en/blogs/whatsapp-business-api-guide)
