/**
 * `/process` — How we work: Audit → Blueprint → Build → Evolve.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md.
 * Strategy: research/SYNTHESIS.md §2 (process brief), §7 rows 4–5
 * (audit $950 credited, walk-away clause, 30-day guarantee).
 */

export interface CtaLink {
  label: string;
  href: string;
}

export interface ProcessMeta {
  title: string;
  description: string;
}

export interface ProcessHero {
  kicker: string;
  /** ≤8 words */
  h1: string;
  sub: string;
}

export interface ProcessStep {
  id: "audit" | "blueprint" | "build" | "evolve";
  /** mono index, e.g. "01" */
  index: string;
  name: string;
  /** mono week tag, e.g. "WEEKS 1–2" */
  week: string;
  headline: string;
  description: string;
  deliverables: string[];
  /** optional callout under the step (walk-away clause, care-plan price) */
  note?: string;
}

export interface GuaranteeTerms {
  kicker: string;
  heading: string;
  terms: string[];
}

export interface CannotFixItem {
  title: string;
  body: string;
}

export interface CannotFixSection {
  kicker: string;
  heading: string;
  intro: string;
  items: CannotFixItem[];
}

export interface CarePlanSection {
  kicker: string;
  heading: string;
  body: string[];
  priceLine: string;
}

export interface ProcessCta {
  heading: string;
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

/* ────────────────────────────────────────────────────────────────────────── */

export const processMeta: ProcessMeta = {
  title: "How we work — Audit, Blueprint, Build, Evolve",
  description:
    "The full ZSTronics engagement, week by week: $950 audit with a walk-away clause, fixed written quote, first automation live in 30 days or you don’t pay, optional care plan from $500/mo.",
};

export const processHero: ProcessHero = {
  kicker: "Process",
  h1: "Audit. Blueprint. Build. Evolve.",
  sub: "The engagement model, week by week, with deliverables and ownership defined at each step.",
};

export const processSteps: ProcessStep[] = [
  {
    id: "audit",
    index: "01",
    name: "Audit",
    week: "WEEKS 1–2",
    headline: "We find where the hours go",
    description:
      "We map workflows, inventory systems, and rank automation candidates by operational payoff.",
    deliverables: [
      "Process inventory: every recurring task, who does it, how long it takes",
      "Prioritized roadmap: each candidate automation ranked by payback",
      "ROI math per item — the shape is “10 hrs/wk × $40/hr × 52 = $20,800/yr recovered”",
      "Fixed written quote for the first build",
    ],
    note: "$950 fixed, credited to a qualifying build. If economics do not work, you keep the roadmap.",
  },
  {
    id: "blueprint",
    index: "02",
    name: "Blueprint",
    week: "WEEKS 2–3",
    headline: "We design it on paper first",
    description:
      "Before build, system flows, handoffs, and success criteria are documented and approved.",
    deliverables: [
      "Architecture diagram of the full automation — you keep it",
      "Data-flow spec: every field, every system, every trigger",
      "Success metrics in writing: hours saved, response time, error rate",
      "Tool-bill forecast: the $40–$180/mo you’ll actually pay after handover",
    ],
  },
  {
    id: "build",
    index: "03",
    name: "Build",
    week: "WEEKS 3–6",
    headline: "First automation live in 30 days",
    description:
      "Build runs on your infrastructure with retries, alerting, and production validation against real data.",
    deliverables: [
      "The working automation, live and processing real data",
      "Error handling and alerting wired to your Slack — it fails loudly, never silently",
      "Documentation plus a Loom walkthrough of every step",
      "Handover session: your team can read, run, and modify what we built",
    ],
  },
  {
    id: "evolve",
    index: "04",
    name: "Evolve",
    week: "ONGOING · OPTIONAL",
    headline: "We watch what we ship",
    description:
      "Post-launch operations cover monitoring, patching, and roadmap iteration as systems and volumes change.",
    deliverables: [
      "Monitoring and alerting on every shipped automation",
      "Fixes and API-change patches — no surprise invoices",
      "Monthly report: runs completed, hours saved, failures caught",
      "Quarterly roadmap review: what to automate next, and what not to",
    ],
    note: "From $500/mo, cancel anytime. All delivered assets remain yours.",
  },
];

export const processGuarantee: GuaranteeTerms = {
  kicker: "Guarantee",
  heading: "The 30-day guarantee, in plain terms",
  terms: [
    "The promise: your first automation is live in production within 30 days of build kickoff.",
    "“Live” means processing real data in your systems — not a demo on ours.",
    "If delivery delay is on us, that build is not billed.",
    "What we need from you: system access in week 1, and feedback within 2 business days of each review.",
    "The clock starts at build kickoff — after Blueprint sign-off — not at the first hello.",
  ],
};

export const processCannotFix: CannotFixSection = {
  kicker: "Honesty",
  heading: "What automation cannot fix",
  intro: "Automation improves execution. It does not replace ownership, strategy, or missing inputs.",
  items: [
    {
      title: "A process nobody follows",
      body: "If execution differs by person, automation amplifies inconsistency. Standardize first.",
    },
    {
      title: "A sales or product problem",
      body: "Faster follow-up does not fix weak demand or offer-market misfit.",
    },
    {
      title: "Decisions that need human judgment",
      body: "Pricing exceptions and high-impact approvals remain human; automation handles prep and routing.",
    },
    {
      title: "Data you don’t collect",
      body: "Reliable automation needs reliable source data. If data is missing, instrumentation comes first.",
    },
  ],
};

export const carePlan: CarePlanSection = {
  kicker: "Evolve",
  heading: "The care plan: we monitor what we ship",
  body: [
    "Includes monitoring, incident response, and patching for shipped automations.",
    "Quarterly review keeps roadmap decisions tied to production data.",
  ],
  priceLine: "From $500/mo · cancel anytime · everything keeps running without us",
};

export const processCta: ProcessCta = {
  heading: "Start where every build starts",
  body: "Audit is 1–2 weeks and produces scope, economics, and rollout order.",
  primaryCta: { label: "Start with the paid audit — $950, credited to your build", href: "/audit" },
  secondaryCta: { label: "Book a 15-minute fit call", href: "/book" },
};
