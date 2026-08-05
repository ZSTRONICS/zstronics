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
  sub: "11 of the 13 US automation agencies we studied hide every price behind a sales call. Here are ours: five bands, a fixed written quote after a free audit, and no invoice surprises after it.",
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
      body: "Every build is quoted fixed, in writing, after a free audit. If scope grows mid-build, we re-quote before work continues — never on the invoice after.",
    },
    {
      title: "Ongoing cost = tool fees only",
      body: "After handover you pay your tool bills, not ours: typically $40–$180/mo total (VPS, LLM API usage, email volume). Itemized in the Blueprint before you sign. No forced retainer.",
    },
    {
      title: "The 30-day guarantee",
      body: "Your first automation is live in production within 30 days of build kickoff — or you don’t pay for that build.",
    },
    {
      title: "The walk-away clause",
      body: "If the audit shows automation won’t pay off for you, we tell you exactly that. You keep the roadmap either way.",
    },
  ],
};

export const pricingComparison: PricingComparison = {
  kicker: "Context",
  heading: "Versus hiring for the same work",
  body: [
    "A full-time ops coordinator runs $55k–$75k a year before benefits; an automation engineer, $100k+ — typical US ranges. A ZSTronics build is $2k–$20k once, plus tool fees, and it doesn’t resign, forget a step, or take the weekend off.",
    "The honest limit: automation replaces the copy-paste between judgments, not the judgment. If the audit shows what you actually need is a person, that’s what the report will say.",
  ],
};

export const pricingFaq: FaqItem[] = [
  {
    q: "Why do you publish prices when nobody else does?",
    a: "Because hiding them serves the agency, not you. 11 of the 13 US competitors we studied require a sales call to hear any number. Published bands let you rule us out in 30 seconds if the budget doesn’t fit — which saves both of us a meeting — and an agency that’s transparent about money before the contract tends to stay transparent after it.",
  },
  {
    q: "Why bands instead of exact prices?",
    a: "Because “CRM follow-up automation” at a 5-person shop and at a 50-person shop are different builds. The band tells you the neighborhood; the free audit gets you a fixed written number for your case. That number then doesn’t move unless the scope does.",
  },
  {
    q: "What are the ongoing costs after launch?",
    a: "Tool fees only — typically $40–$180/mo in total: a VPS around $20–$40, LLM API usage, and email or SMS volume. We itemize the forecast in your Blueprint before you sign anything. The care plan is optional and separate.",
  },
  {
    q: "Is the $950 audit required before a build?",
    a: "No. For a single workflow, the free audit call is usually enough to produce a fixed quote. The paid audit is for multi-system work: 1–2 weeks inside your operations, a prioritized roadmap as the deliverable, and the $950 credited in full to any build started within 60 days.",
  },
  {
    q: "What does the 30-day guarantee actually cover?",
    a: "Your first workflow live in production — processing real data in your systems — within 30 days of build kickoff, provided we get system access in week 1. If we miss the date and the delay is ours, you don’t pay for that build. Full terms are on the process page.",
  },
  {
    q: "What if we can’t afford this yet?",
    a: "Then don’t buy it — under about $1k of budget, custom automation rarely beats an off-the-shelf Zapier or Make template, and we’ll say so. Read our teardowns, take what works, and come back when the manual work costs more than the build.",
  },
];

export const pricingCta: PricingCta = {
  heading: "Get a number for your case",
  body: "A 15-minute scoping call: you describe the manual work, we tell you the band it lands in and what we’d build first. Fixed written quote follows the free audit.",
  primaryCta: { label: "Book a scoping call", href: "/book" },
  secondaryCta: { label: "Take the 60-second scoping quiz", href: "/audit" },
};
