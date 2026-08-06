/**
 * `/work` — Proof page. At launch: demos + sample deliverables + the
 * design-partner offer. Metric-led case cards slot in as builds ship.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md — never fabricate clients,
 * logos, or results. The honesty IS the positioning here.
 */

export interface CtaLink {
  label: string;
  href: string;
}

export interface WorkMeta {
  title: string;
  description: string;
}

export interface WorkIntro {
  kicker: string;
  /** ≤8 words */
  h1: string;
  body: string;
}

/** Matches AnimationKey values from `@/content/services/types` for the 4 demos shown here. */
export type DemoId = "workflow" | "brain" | "voice" | "pnl";

export interface DemoProofCard {
  id: DemoId;
  /** mono label, e.g. "DEMO / N8N" */
  label: string;
  title: string;
  /** what the demo shows and why it counts as proof */
  body: string;
  href: string;
  linkLabel: string;
}

export interface SampleDeliverable {
  title: string;
  body: string;
}

export interface WorkDeliverables {
  kicker: string;
  heading: string;
  intro: string;
  items: SampleDeliverable[];
}

export interface DesignPartnerOffer {
  kicker: string;
  heading: string;
  body: string[];
  cta: CtaLink;
}

export interface WorkCta {
  heading: string;
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

/* ────────────────────────────────────────────────────────────────────────── */

export const workMeta: WorkMeta = {
  title: "Proof — working demos, sample deliverables",
  description:
    "ZSTronics launched in 2026, so instead of a logo wall: working demos of every automation we sell, samples of the audit report and architecture diagram you’d receive, and a design-partner offer for the businesses that go first.",
};

export const workIntro: WorkIntro = {
  kicker: "Proof",
  h1: "The demo is the case study.",
  body: "This page shows live demos and real delivery formats. No invented social proof.",
};

export const workEmptyState =
  "No published client case studies yet. Verified case cards will be added as builds ship and clients approve publication.";

export const workDemoCards: DemoProofCard[] = [
  {
    id: "workflow",
    label: "DEMO / N8N",
    title: "A workflow, executing",
    body: "A real n8n execution pattern: trigger, routing, retries, and completion signal.",
    href: "/services/n8n-automation",
    linkLabel: "Watch it run",
  },
  {
    id: "brain",
    label: "DEMO / COMPANY BRAIN",
    title: "A knowledge graph, thinking",
    body: "~120 linked nodes across SOPs, clients, and docs with source-linked retrieval behavior.",
    href: "/services/company-brain",
    linkLabel: "Explore the graph",
  },
  {
    id: "voice",
    label: "DEMO / VOICE",
    title: "A phone call, answered",
    body: "Call flow demo: understand intent, respond, book, and escalate when required.",
    href: "/services/voice-agents",
    linkLabel: "Hear it work",
  },
  {
    id: "pnl",
    label: "DEMO / FINANCE",
    title: "A ledger, reconciling itself",
    body: "Reconciliation demo across bank, invoicing, and payroll feeds with mismatch detection.",
    href: "/services/finance-automation",
    linkLabel: "See it reconcile",
  },
];

export const workDeliverables: WorkDeliverables = {
  kicker: "Deliverables",
  heading: "What you’d actually receive",
  intro: "These are the exact formats used in engagements.",
  items: [
    {
      title: "The audit report",
      body: "Process inventory, ranked roadmap, ROI math, and first-build quote in one decision packet.",
    },
    {
      title: "The architecture diagram",
      body: "One-page map of systems, triggers, data flow, and failure paths approved before implementation.",
    },
  ],
};

// CONFIRM: design-partner discount rate and slot count are founder decisions —
// update here and nowhere else before this section goes live.
export const designPartnerOffer: DesignPartnerOffer = {
  kicker: "Founding clients",
  heading: "The design-partner deal",
  body: [
    "Three design-partner slots at 20% off fixed quote in exchange for publication rights to an approved case study.",
    "Clients receive priority scheduling and publication review rights (including anonymization).",
  ],
  cta: { label: "Apply for a design-partner build", href: "/contact" },
};

export const workCta: WorkCta = {
  heading: "See the numbers for your own operation",
  body: "Use the audit to map your top automation opportunities, budget range, and rollout order.",
  primaryCta: { label: "Book a free automation audit", href: "/audit" },
  secondaryCta: { label: "See all 14 services", href: "/services" },
};
