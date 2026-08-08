/**
 * `/` — Home page content.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md (banned words grep-enforced).
 * Strategy: research/SYNTHESIS.md §2 (home brief), §5 (copy), §7 (decisions).
 *
 * Every number below is either (a) a named industry statistic or (b) a fact
 * about ZSTronics itself. Nothing is an implied client result — we have none
 * yet, and /work says so out loud.
 */

export interface CtaLink {
  label: string;
  href: string;
}

export interface HomeMeta {
  title: string;
  description: string;
}

export interface HomeHero {
  /** ≤8 words */
  h1: string;
  /** mono eyebrow above the H1 */
  qualifier: string;
  /** mechanism + proof */
  sub: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface HomePain {
  title: string;
  body: string;
  /** big mono number */
  stat: string;
  statLabel: string;
}

export interface HomeProblem {
  kicker: string;
  heading: string;
  pains: HomePain[];
}

export interface MethodologyStep {
  /** mono index, e.g. "01" */
  index: string;
  name: string;
  line: string;
}

export interface HomeMethodology {
  kicker: string;
  heading: string;
  steps: MethodologyStep[];
  guaranteeLine: string;
  link: CtaLink;
}

export interface HomeServicesIntro {
  kicker: string;
  heading: string;
  intro: string;
  link: CtaLink;
}

export interface ProofItem {
  /** mono label, e.g. "DEMO 01" */
  label: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}

export interface HomeProofStrip {
  kicker: string;
  heading: string;
  body: string;
  items: ProofItem[];
  link: CtaLink;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PricingTeaserBand {
  name: string;
  price: string;
  blurb: string;
}

export interface HomePricingTeaser {
  kicker: string;
  heading: string;
  intro: string;
  bands: PricingTeaserBand[];
  deRisk: string;
  cta: CtaLink;
}

export interface HomeTrustPillar {
  title: string;
  body: string;
}

export interface HomeTrustFlowStep {
  step: string;
  detail: string;
}

export interface HomeCompanyFact {
  label: string;
  value: string;
}

export interface HomeCompanyPoint {
  title: string;
  body: string;
}

export interface HomeCompanyProfile {
  kicker: string;
  heading: string;
  intro: string;
  facts: HomeCompanyFact[];
  points: HomeCompanyPoint[];
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface HomeTrustConcept {
  kicker: string;
  heading: string;
  intro: string;
  pillars: HomeTrustPillar[];
  flowHeading: string;
  flowSteps: HomeTrustFlowStep[];
  assurance: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface HomeHonestyItem {
  title: string;
  body: string;
}

export interface HomeHonesty {
  kicker: string;
  heading: string;
  items: HomeHonestyItem[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface HomeFinalCta {
  kicker: string;
  heading: string;
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

/* ────────────────────────────────────────────────────────────────────────── */

export const homeMeta: HomeMeta = {
  title: "AI automation with published prices — live in 30 days",
  description:
    "ZSTronics builds n8n workflows, AI agents, and voice systems for US businesses doing $1M–$50M. Prices are published, scope is written, and first production automation targets 30 days.",
};

export const homeHero: HomeHero = {
  h1: "Automations that clear your backlog.",
  qualifier: "For US businesses doing $1M–$50M",
  sub: "Built on n8n, Claude, and your current stack. You get a written quote, clear scope, and a practical 30-day go-live target.",
  primaryCta: { label: "Get my free automation audit", href: "/audit" },
  secondaryCta: { label: "See what we build", href: "/services" },
};

export const homeProblem: HomeProblem = {
  kicker: "The problem",
  heading: "Where the hours actually go",
  pains: [
    {
      title: "Manual work eats a day a week",
      body: "Most teams lose 6.1–7.2 hours a week to copy-paste and status chasing. That is roughly one workday, every week.",
      stat: "6–7 hrs",
      statLabel: "lost per worker, per week — industry median",
    },
    {
      title: "Leads go cold while nobody replies",
      body: "Average B2B first reply time is about 42 hours. By then, many buyers have already moved on.",
      stat: "42 hrs",
      statLabel: "average B2B first-reply time — industry data",
    },
    {
      title: "The books close a week late",
      body: "Half of finance teams still take 5+ business days to close. That slows decisions and hides issues until late.",
      stat: "5+ days",
      statLabel: "monthly close for 50% of finance teams",
    },
  ],
};

export const homeMethodology: HomeMethodology = {
  kicker: "Methodology",
  heading: "Audit → Blueprint → Build → Evolve",
  steps: [
    {
      index: "01",
      name: "Audit",
      line: "We map your process and rank automations by payback, in dollars.",
    },
    {
      index: "02",
      name: "Blueprint",
      line: "Before build starts, you get a fixed quote, architecture map, and success checks.",
    },
    {
      index: "03",
      name: "Build",
      line: "We ship your first automation with retries, alerts, and documentation.",
    },
    {
      index: "04",
      name: "Evolve",
      line: "We monitor usage, patch drift, and queue the next build from your roadmap.",
    },
  ],
  guaranteeLine: "Delivery model: scope first, then production rollout.",
  link: { label: "Read the full process", href: "/process" },
};

export const homeServicesIntro: HomeServicesIntro = {
  kicker: "Service-level delivery",
  heading: "Each service has scope, stack, and handover.",
  intro: "Every service page shows what we build, which tools we use, and what your team owns at handover.",
  link: { label: "See all 15 services", href: "/services" },
};

export const homeProofStrip: HomeProofStrip = {
  kicker: "Proof",
  heading: "Founded 2026. No logo wall — on purpose.",
  body: "No borrowed logos. No invented testimonials. Proof lives in demos and delivery artifacts.",
  items: [
    {
      label: "DEMO 01",
      title: "An n8n workflow, executing",
      body: "The hero animation above is the real shape of what we ship: trigger, bezier connectors, retries, and the green tick when items clear.",
      href: "/services/n8n-automation",
      linkLabel: "Watch it run",
    },
    {
      label: "DEMO 02",
      title: "A Company Brain, thinking",
      body: "~120 nodes of SOPs, clients, and docs linking themselves live — the knowledge system that answers in seconds, source cited.",
      href: "/services/company-brain",
      linkLabel: "Explore the graph",
    },
    {
      label: "DEMO 03",
      title: "A voice agent, answering",
      body: "The waveform demo takes the call, books the slot, and routes real emergencies to a human — at 3 am, every time.",
      href: "/services/voice-agents",
      linkLabel: "Hear it work",
    },
  ],
  link: { label: "See all the proof", href: "/work" },
};

export const homeStats: StatItem[] = [
  { value: "15", label: "services, each priced on this site" },
  { value: "100%", label: "of quotes fixed and in writing" },
  { value: "30 days", label: "target to first live production automation" },
  { value: "n8n", label: "self-hosted — no per-task fees" },
];

export const homeCompanyProfile: HomeCompanyProfile = {
  kicker: "Company profile",
  heading: "Company-level controls teams can audit",
  intro: "For ops, finance, and IT reviewers: this is the operating baseline behind every engagement.",
  facts: [
    { label: "Legal entity", value: "ZSTronics LLC (United States)" },
    { label: "Commercial model", value: "Fixed-scope project pricing with a written quote" },
    { label: "Primary stack", value: "n8n (self-hosted), Claude API, Postgres, Docker" },
    { label: "Delivery SLA", value: "First production automation live in 30 days" },
  ],
  points: [
    {
      title: "Governance before implementation",
      body: "Scope, owners, and acceptance criteria are documented before build starts.",
    },
    {
      title: "Operational risk controls included",
      body: "Runs include retries, alerting, and approval gates for irreversible actions.",
    },
    {
      title: "Ownership transfer is built in",
      body: "Handover includes runbooks, walkthroughs, and account access so your team owns operations.",
    },
  ],
  primaryCta: { label: "See how delivery works", href: "/process" },
  secondaryCta: { label: "Review pricing", href: "/pricing" },
};

export const homePricingTeaser: HomePricingTeaser = {
  kicker: "Pricing",
  heading: "Prices on the website. Yes, really.",
  intro: "Most agencies hide pricing. We publish ours:",
  bands: [
    {
      name: "Single workflow",
      price: "$2k–$6k",
      blurb: "One automation, built and live in 2–4 weeks.",
    },
    {
      name: "Multi-system project",
      price: "$6k–$20k",
      blurb: "Several workflows wired across your CRM, inbox, and books.",
    },
    {
      name: "Custom software",
      price: "$15k+",
      blurb: "Internal tools and SaaS you own outright — source code included.",
    },
  ],
  deRisk: "Free audit first, then fixed written quote. After handover, ongoing cost is usually tool fees only.",
  cta: { label: "See full pricing", href: "/pricing" },
};

export const homeTrustConcept: HomeTrustConcept = {
  kicker: "Data control",
  heading: "Adopt AI without data chaos",
  intro: "You get private workflows with clear boundaries around prompts, files, and access.",
  pillars: [
    {
      title: "One approved route for AI work",
      body: "Instead of staff pasting client data into random chat tabs, your team gets one approved path tied to process owners.",
    },
    {
      title: "No silent training surprises",
      body: "For API-based model usage, we use provider terms that do not train on your API traffic and document that boundary in your Blueprint.",
    },
    {
      title: "Memory where you choose",
      body: "If a workflow needs retrieval, we define what gets indexed, where it lives, and who can read it before go-live.",
    },
  ],
  flowHeading: "How a controlled run works",
  flowSteps: [
    {
      step: "01 · Trigger",
      detail: "An approved source starts the run: form submit, inbox event, CRM stage, or schedule.",
    },
    {
      step: "02 · Process",
      detail: "n8n runs deterministic steps, then calls the model only where AI is needed.",
    },
    {
      step: "03 · Guardrails",
      detail: "Branch rules, validation, retries, and optional human approval protect irreversible actions.",
    },
    {
      step: "04 · Audit",
      detail: "Each run writes logs and output records so teams can trace what happened and why.",
    },
  ],
  assurance: "If your compliance bar is higher than our current stack can satisfy, we say it in the audit before you spend.",
  primaryCta: { label: "Get my free automation audit", href: "/audit" },
  secondaryCta: { label: "Read our process", href: "/process" },
};

export const homeHonesty: HomeHonesty = {
  kicker: "Before you buy",
  heading: "What automation does not fix",
  items: [
    {
      title: "No process owner",
      body: "If nobody owns the workflow, automation just makes confusion happen faster. We require a clear owner per build.",
    },
    {
      title: "Unstable source data",
      body: "If your CRM or inbox rules change weekly, we pause and stabilize inputs first. Otherwise the runbook rots in month one.",
    },
    {
      title: "No approver for irreversible actions",
      body: "Refunds, payouts, and deletes need a named approver path. We can automate preparation, then keep the final confirm human.",
    },
  ],
};

export const homeFaq: FaqItem[] = [
  {
    q: "What do you actually build?",
    a: "15 services across operations automation, customer response, knowledge systems, and custom builds. Each service page shows scope, stack, and a working demo.",
  },
  {
    q: "What does it cost?",
    a: "Published bands: workflow $2k–$6k, multi-system project $6k–$20k, custom software $15k+, care from $500/mo. Final quotes are fixed in writing after audit.",
  },
  {
    q: "How fast is “live”?",
    a: "Typical first production automation is live within 30 days of build kickoff. Single workflows usually land in 2–4 weeks after scope sign-off.",
  },
  {
    q: "Is our data safe?",
    a: "Runs are designed around infrastructure control, credential isolation, and documented data flow in Blueprint. NDA is available on request.",
  },
];

export const homeFinalCta: HomeFinalCta = {
  kicker: "Next step",
  heading: "Find out what’s automatable — free",
  body: "In 30 minutes, we map your top candidates, budget range, and rollout order.",
  primaryCta: { label: "Get my free automation audit", href: "/audit" },
  secondaryCta: { label: "See how we work", href: "/process" },
};
