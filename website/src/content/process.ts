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
  sub: "The whole engagement, week by week, with the deliverable named at every step — published here so you can hold us to it. First automation live in 30 days, or you don’t pay.",
};

export const processSteps: ProcessStep[] = [
  {
    id: "audit",
    index: "01",
    name: "Audit",
    week: "WEEKS 1–2",
    headline: "We find where the hours go",
    description:
      "One to two weeks inside your operations: we shadow the workflows, inventory the tool stack, and put a payback number on every manual process. No pitch deck comes out of this step — a ranked list does.",
    deliverables: [
      "Process inventory: every recurring task, who does it, how long it takes",
      "Prioritized roadmap: each candidate automation ranked by payback",
      "ROI math per item — the shape is “10 hrs/wk × $40/hr × 52 = $20,800/yr recovered”",
      "Fixed written quote for the first build",
    ],
    note: "The walk-away clause: if the audit shows automation won’t pay off for you, we say exactly that — and you keep the roadmap. $950 fixed, credited in full to any build started within 60 days.",
  },
  {
    id: "blueprint",
    index: "02",
    name: "Blueprint",
    week: "WEEKS 2–3",
    headline: "We design it on paper first",
    description:
      "Before a single node is built, you see the whole system: what connects to what, where the data flows, and what “working” means in numbers you agreed to.",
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
      "We build on your infrastructure with error handling, retries, and alerting from day one, test against your real data, and ship to production — not to a demo environment.",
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
      "APIs change, volumes grow, edge cases appear in week six that didn’t exist in week one. The care plan keeps every automation monitored, patched, and improving — and queues the next build from your roadmap.",
    deliverables: [
      "Monitoring and alerting on every shipped automation",
      "Fixes and API-change patches — no surprise invoices",
      "Monthly report: runs completed, hours saved, failures caught",
      "Quarterly roadmap review: what to automate next, and what not to",
    ],
    note: "From $500/mo, cancel anytime. Everything we shipped keeps running and stays yours — the care plan is insurance, not lock-in.",
  },
];

export const processGuarantee: GuaranteeTerms = {
  kicker: "Guarantee",
  heading: "The 30-day guarantee, in plain terms",
  terms: [
    "The promise: your first automation is live in production within 30 days of build kickoff.",
    "“Live” means processing real data in your systems — not a demo on ours.",
    "If we miss the date and the delay is ours, you don’t pay for that build.",
    "What we need from you: system access in week 1, and feedback within 2 business days of each review.",
    "The clock starts at build kickoff — after Blueprint sign-off — not at the first hello.",
  ],
};

export const processCannotFix: CannotFixSection = {
  kicker: "Honesty",
  heading: "What automation cannot fix",
  intro: "Some of the most useful audit findings are the ones that end the project. Automation makes a process faster and more reliable — it can’t decide what the process should be. We won’t build around any of these:",
  items: [
    {
      title: "A process nobody follows",
      body: "If three people do the task three different ways, automating one of them just makes the arguments faster. Fix the process first — we’ll help you write it down, and that part is often the real win.",
    },
    {
      title: "A sales or product problem",
      body: "Faster follow-up multiplies demand that already exists. If the leads aren’t coming in, or the offer isn’t landing, no pipeline fixes that — and we’ll say so in the audit rather than sell you one.",
    },
    {
      title: "Decisions that need human judgment",
      body: "Pricing exceptions, hiring calls, the client who’s about to churn — those keep a human. We automate the paperwork around the decision, never the decision itself.",
    },
    {
      title: "Data you don’t collect",
      body: "A live P&L needs your invoices in a system, not in a shoebox. Sometimes step one is “start recording X for a month” — and the build waits until the data exists.",
    },
  ],
};

export const carePlan: CarePlanSection = {
  kicker: "Evolve",
  heading: "The care plan: we monitor what we ship",
  body: [
    "Every automation we build ships with alerting — but alerts need someone watching. On the care plan, that’s us: we see the failed run before you do, patch the API change before it breaks a workflow, and send a monthly report with real numbers: runs completed, hours saved, failures caught and fixed.",
    "It also keeps your roadmap moving. Each quarter we review what shipped, what the numbers say, and what to build next — the audit never really ends, it just gets cheaper.",
  ],
  priceLine: "From $500/mo · cancel anytime · everything keeps running without us",
};

export const processCta: ProcessCta = {
  heading: "Start where every build starts",
  body: "The audit is 1–2 weeks, $950 fixed, credited in full to your build — and if the numbers say “don’t automate,” that’s what the report says. You keep the roadmap either way.",
  primaryCta: { label: "Start with the paid audit — $950, credited to your build", href: "/audit" },
  secondaryCta: { label: "Book a 15-minute fit call", href: "/book" },
};
