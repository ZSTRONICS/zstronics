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
  body: "ZSTronics launched in 2026. We could pad this page with stock logos and a vague “trusted by” row — the standard move for new agencies. Instead: working demos of what we sell, samples of what you’d receive, and a plainly stated offer for the businesses that go first.",
};

export const workEmptyState =
  "No client case studies yet — that’s what launching in 2026 looks like when you refuse to invent them. Metric-led case cards (“X hrs/month saved, $Y recovered”) will fill this page as builds ship, each with the client’s sign-off.";

export const workDemoCards: DemoProofCard[] = [
  {
    id: "workflow",
    label: "DEMO / N8N",
    title: "A workflow, executing",
    body: "The homepage hero isn’t a stock animation — it’s the anatomy of a real n8n build: trigger, bezier connectors, retries, and the green tick when items clear. This is what your automation looks like on our screen before it looks like recovered hours on yours.",
    href: "/services/n8n-automation",
    linkLabel: "Watch it run",
  },
  {
    id: "brain",
    label: "DEMO / COMPANY BRAIN",
    title: "A knowledge graph, thinking",
    body: "~120 nodes of SOPs, clients, docs, and automations linking themselves in real time. This is the Company Brain we build so “where’s the onboarding doc?” takes seconds and comes back with the source cited — not another 20-minute hunt.",
    href: "/services/company-brain",
    linkLabel: "Explore the graph",
  },
  {
    id: "voice",
    label: "DEMO / VOICE",
    title: "A phone call, answered",
    body: "The waveform plays both sides of a real call shape: listen, reply, book the appointment, route the emergency to a human. Small businesses miss 62% of their calls (industry call data) — a voice agent answers every one, including the 3 am ones.",
    href: "/services/voice-agents",
    linkLabel: "Hear it work",
  },
  {
    id: "pnl",
    label: "DEMO / FINANCE",
    title: "A ledger, reconciling itself",
    body: "Rows tick in, two mismatches re-check to corrected values, and a “−$1,240 found” badge lands — demo numbers, real mechanics. This is the live P&L build: bank, invoicing, and payroll feeds reconciling nightly, so month-end stops being a 5-day archaeology dig.",
    href: "/services/finance-automation",
    linkLabel: "See it reconcile",
  },
];

export const workDeliverables: WorkDeliverables = {
  kicker: "Deliverables",
  heading: "What you’d actually receive",
  intro: "Redacted deliverables from live engagements will be published here as they ship. Until then, these are the real formats we work from — not marketing mock-ups.",
  items: [
    {
      title: "The audit report",
      body: "8–12 pages: a process inventory, a ranked automation roadmap, ROI math per item (“10 hrs/wk × $40/hr × 52 = $20,800/yr recovered”), and a fixed written quote for the first build. This is the $950 deliverable — and it’s what you keep if our advice is “don’t build yet.”",
    },
    {
      title: "The architecture diagram",
      body: "Every build starts as a one-page diagram: systems, triggers, data flows, failure paths. You approve it before we build a single node, and you keep it after handover — the same diagram our own contact form’s n8n pipeline is published from.",
    },
  ],
};

// CONFIRM: design-partner discount rate and slot count are founder decisions —
// update here and nowhere else before this section goes live.
export const designPartnerOffer: DesignPartnerOffer = {
  kicker: "Founding clients",
  heading: "The design-partner deal",
  body: [
    "We’re taking 3 design-partner builds at 20% off the quoted fixed price. The trade, stated plainly: you let us publish a metric-led case study — real numbers, your review before anything ships, anonymized if you prefer.",
    "You get the discount, first-in-line scheduling, and a build we cannot afford to get wrong. We get the proof this page is waiting for. That’s the entire deal — no fine print to find later.",
  ],
  cta: { label: "Apply for a design-partner build", href: "/contact" },
};

export const workCta: WorkCta = {
  heading: "See the numbers for your own operation",
  body: "The fastest way to judge us is the free audit: which three automations we’d build for you, what each costs, and the payback math — in writing.",
  primaryCta: { label: "Book a free automation audit", href: "/audit" },
  secondaryCta: { label: "See all 14 services", href: "/services" },
};
