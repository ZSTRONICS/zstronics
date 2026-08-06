/**
 * `/pricing` — The differentiator page.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md.
 * Bands are EXACTLY per research/SYNTHESIS.md §7 row 3:
 * workflow $2k–$6k · project $6k–$20k · software $15k+ · care from $500/mo ·
 * audit $950 credited. Adjust numbers only via founder decision, never here.
 */

export interface CtaLink {
  label: string;
  href: string;
}

export interface PricingMeta {
  title: string;
  description: string;
}

export interface PricingHero {
  kicker: string;
  /** ≤8 words */
  h1: string;
  sub: string;
}

export interface PricingBand {
  id: "audit" | "workflow" | "project" | "software" | "care";
  name: string;
  price: string;
  /** small print under the price */
  priceNote?: string;
  timeline: string;
  summary: string;
  included: string[];
  cta: CtaLink;
  /** highlight the most common starting point */
  featured?: boolean;
}

export interface DeRiskItem {
  title: string;
  body: string;
}

export interface PricingDeRisk {
  kicker: string;
  heading: string;
  items: DeRiskItem[];
}

export interface PricingComparison {
  kicker: string;
  heading: string;
  body: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PricingCta {
  heading: string;
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

/* ────────────────────────────────────────────────────────────────────────── */

export const pricingMeta: PricingMeta = {
  title: "Pricing — published bands, fixed written quotes",
  description:
    "Automation pricing, on the page: single workflow $2k–$6k, multi-system project $6k–$20k, custom software $15k+, care plan from $500/mo, $950 audit credited to your build. Fixed written quote after a free audit.",
};

export const pricingHero: PricingHero = {
  kicker: "Pricing",
  h1: "What automation costs — published.",
  sub: "Five bands, fixed written quotes, and clear handover costs.",
};

export const pricingBands: PricingBand[] = [
  {
    id: "audit",
    name: "Automation Audit",
    price: "$950",
    priceNote: "credited in full to a build started within 60 days",
    timeline: "1–2 weeks",
    summary: "The paid deep-dive: we sit inside your operations and put a payback number on every manual process.",
    included: [
      "Process inventory: every recurring task, who does it, what it costs",
      "Prioritized roadmap with ROI math per automation",
      "Fixed written quote for the first build",
      "Walk-away clause: if automation won’t pay off, we say so — you keep the roadmap",
    ],
    cta: { label: "Start with the $950 audit", href: "/audit" },
  },
  {
    id: "workflow",
    name: "Single workflow build",
    price: "$2k–$6k",
    timeline: "2–4 weeks",
    summary: "One automation, end to end — the classic first project.",
    included: [
      "One workflow on n8n, Make, Zapier, or custom code — whichever runs cheapest for your volume",
      "Error handling, retry logic, and alerting: it fails loudly in your Slack, never silently",
      "Documentation plus a Loom walkthrough of every node",
      "30 days of post-launch fixes included",
    ],
    cta: { label: "Get a fixed quote for a workflow", href: "/audit" },
    featured: true,
  },
  {
    id: "project",
    name: "Multi-system project",
    price: "$6k–$20k",
    timeline: "4–8 weeks",
    summary: "Several workflows wired across your CRM, inbox, books, and phones.",
    included: [
      "3–8 connected workflows across your stack — HubSpot, QuickBooks, Slack, Shopify, and the rest",
      "Architecture diagram and data-flow spec approved before build starts",
      "Staged rollout: the first workflow is live inside 30 days",
      "Team handover session plus full documentation",
    ],
    cta: { label: "Scope a multi-system project", href: "/audit" },
  },
  {
    id: "software",
    name: "Custom software",
    price: "$15k+",
    timeline: "4–12 weeks",
    summary: "Internal tools and SaaS you own outright — built to replace per-seat subscriptions.",
    included: [
      "Working v1 from spec in 4–8 weeks, typical",
      "You keep the source code and the roadmap",
      "The 20% of features you use daily — none of the 80% you pay for and ignore",
      "Deployed on infrastructure you control, with docs",
    ],
    cta: { label: "Scope a software build", href: "/audit" },
  },
  {
    id: "care",
    name: "Care plan (Evolve)",
    price: "from $500/mo",
    priceNote: "monthly, cancel anytime — everything keeps running without us",
    timeline: "ongoing",
    summary: "We monitor what we ship, patch what drifts, and queue the next build.",
    included: [
      "Monitoring and alerting on every automation we’ve shipped",
      "Fixes and API-change patches inside the plan — no surprise invoices",
      "Monthly report: runs completed, hours saved, failures caught",
      "Priority scheduling for new builds from your roadmap",
    ],
    cta: { label: "Ask about the care plan", href: "/contact" },
  },
];

export const pricingDeRisk: PricingDeRisk = {
  kicker: "De-risk",
  heading: "How the risk stays on our side",
  items: [
    {
      title: "Fixed written quote",
      body: "Every build is fixed in writing after audit. If scope changes, re-quote happens before work continues.",
    },
    {
      title: "Ongoing cost = tool fees only",
      body: "After handover, cost is typically tool fees ($40–$180/mo). Forecast is itemized in Blueprint before sign-off.",
    },
    {
      title: "The 30-day guarantee",
      body: "First production automation goes live within 30 days of kickoff, or the build is not billed.",
    },
    {
      title: "The walk-away clause",
      body: "If audit economics do not work, we say so and you keep the roadmap.",
    },
  ],
};

export const pricingComparison: PricingComparison = {
  kicker: "Context",
  heading: "Versus hiring for the same work",
  body: [
    "Typical US hiring ranges are materially higher than a one-time automation build, especially for recurring operational tasks.",
    "Automation removes repeatable execution work; judgment and ownership remain human.",
  ],
};

export const pricingFaq: FaqItem[] = [
  {
    q: "Why do you publish prices when nobody else does?",
    a: "Because buyers should qualify fit before booking a call. Published bands save time on both sides.",
  },
  {
    q: "Why bands instead of exact prices?",
    a: "Scope varies by systems, volume, and approval paths. Bands show range; audit produces the fixed written number.",
  },
  {
    q: "What are the ongoing costs after launch?",
    a: "Usually tool fees only (VPS, API usage, communication volume), forecasted in Blueprint. Care plan is optional.",
  },
  {
    q: "Is the $950 audit required before a build?",
    a: "Not always. Single workflows often start after free audit. Multi-system engagements usually benefit from the paid deep-dive audit.",
  },
  {
    q: "What does the 30-day guarantee actually cover?",
    a: "First workflow live in production within 30 days of kickoff, assuming timely system access and feedback. Full terms are on Process.",
  },
];

export const pricingCta: PricingCta = {
  heading: "Get a number for your case",
  body: "In 15 minutes, we map your use case to a pricing band and define the next scoping step.",
  primaryCta: { label: "Book a scoping call", href: "/book" },
  secondaryCta: { label: "Take the 60-second scoping quiz", href: "/audit" },
};
