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
    "ZSTronics builds n8n workflows, AI agents, voice agents, and finance automation for US businesses doing $1M–$50M. Fixed prices on the site, working demo of every service, first automation live in 30 days — or you don’t pay.",
};

export const homeHero: HomeHero = {
  h1: "Your back office runs itself.",
  qualifier: "For US businesses doing $1M–$50M",
  sub: "We design and build the automations your ops team keeps putting off — on n8n, Claude, and the tools you already run. Prices are published on this site. Your first automation is live in 30 days, or you don’t pay.",
  primaryCta: { label: "Book a free automation audit", href: "/audit" },
  secondaryCta: { label: "See what we build", href: "/services" },
};

export const homeProblem: HomeProblem = {
  kicker: "The problem",
  heading: "Where the hours actually go",
  pains: [
    {
      title: "Manual work eats a day a week",
      body: "Knowledge workers lose 6.1–7.2 hours every week to copy-paste, re-keying, and status-chasing — the median across McKinsey, Slack, and Salesforce surveys. That’s a full workday, per person, gone.",
      stat: "6–7 hrs",
      statLabel: "lost per worker, per week — industry median",
    },
    {
      title: "Leads go cold while nobody replies",
      body: "The average B2B lead waits 42 hours for a first reply; 38% never hear back at all. Yet leads contacted within 5 minutes are 21× more likely to qualify, and 78% of buyers pick whoever responds first.",
      stat: "42 hrs",
      statLabel: "average B2B first-reply time — industry data",
    },
    {
      title: "The books close a week late",
      body: "Half of finance teams take more than 5 business days to close the month. You end up making March decisions on January numbers — and finding the $1,200 mismatch in April.",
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
      line: "We map your processes and rank every automation by payback — in dollars, on paper.",
    },
    {
      index: "02",
      name: "Blueprint",
      line: "You get a fixed written quote, an architecture diagram, and success metrics before any build starts.",
    },
    {
      index: "03",
      name: "Build",
      line: "Your first automation goes live in production within 30 days — with error handling, alerting, and docs.",
    },
    {
      index: "04",
      name: "Evolve",
      line: "We monitor what we ship, patch what drifts, and queue the next build from your roadmap.",
    },
  ],
  guaranteeLine: "First automation live in 30 days — or you don’t pay.",
  link: { label: "Read the full process", href: "/process" },
};

export const homeServicesIntro: HomeServicesIntro = {
  kicker: "Services",
  heading: "14 services. One rule.",
  intro: "Every service on this site has a working demo, a published price band, and the named tools we’d build it with — no mystery decks, no “book a call to find out what we do.”",
  link: { label: "See all 14 services", href: "/services" },
};

export const homeProofStrip: HomeProofStrip = {
  kicker: "Proof",
  heading: "Founded 2026. No logo wall — on purpose.",
  body: "We launched this year, so you won’t see borrowed logos or invented testimonials here. Instead, every demo on this site is a working build of the thing we sell. The demo is the case study.",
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
  { value: "14", label: "services, each priced on this site" },
  { value: "100%", label: "of quotes fixed and in writing" },
  { value: "30 days", label: "to your first live automation — or you don’t pay" },
  { value: "n8n", label: "self-hosted — no per-task fees" },
];

export const homePricingTeaser: HomePricingTeaser = {
  kicker: "Pricing",
  heading: "Prices on the website. Yes, really.",
  intro: "Most agencies make you book a call to hear a number. Ours are published:",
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
  deRisk: "Every build gets a fixed written quote after a free audit. Ongoing cost after handover = tool fees only, typically $40–$180/mo.",
  cta: { label: "See full pricing", href: "/pricing" },
};

export const homeFaq: FaqItem[] = [
  {
    q: "What do you actually build?",
    a: "14 services: n8n workflows, AI agents, chatbots, voice agents, lead-gen pipelines, email triage, P&L and finance automation, SOP automation, Company Brain knowledge systems, RAG, custom software, ERP, DevOps, and business websites. Each service page shows a working demo and the tools we’d build with.",
  },
  {
    q: "What does it cost?",
    a: "A single workflow is $2k–$6k, a multi-system project $6k–$20k, custom software $15k+, and the care plan starts at $500/mo. Every build gets a fixed written quote after a free audit — the number doesn’t move unless the scope does. After handover you pay tool fees only, typically $40–$180/mo.",
  },
  {
    q: "How fast is “live”?",
    a: "Your first automation is processing real data in your systems within 30 days of build kickoff — guaranteed, or you don’t pay for it. A typical single workflow is scoped in a week and built in 2–4 weeks.",
  },
  {
    q: "Is our data safe?",
    a: "Automations run on self-hosted n8n on infrastructure you control, credentials stay in your vaults, and LLM calls go through commercial APIs (Claude by default) that don’t train on API traffic. NDA on request; the Blueprint step maps every data flow before anything runs.",
  },
  {
    q: "What if automation won’t pay off for us?",
    a: "Then we tell you — it’s written into the audit terms. You hear “don’t build this yet,” you keep the roadmap, and we point you at the cheaper fix. An agency that never says no is selling builds, not results.",
  },
];

export const homeFinalCta: HomeFinalCta = {
  kicker: "Next step",
  heading: "Find out what’s automatable — free",
  body: "A 30-minute audit call. We tell you which three automations we’d build first, what each would cost, and the ROI math behind them. If the numbers don’t work, we say so — and you keep the notes.",
  primaryCta: { label: "Book a free automation audit", href: "/audit" },
  secondaryCta: { label: "See how we work", href: "/process" },
};
