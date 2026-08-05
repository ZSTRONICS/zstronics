/**
 * `/about` — Founder-forward trust page.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md.
 * Founder name/photo/video are CONFIRM placeholders that live in
 * src/config/site.ts (single source of truth) — this file interpolates them,
 * so confirming them there updates this page automatically.
 */

import { site, waLink } from "@/config/site";

export interface CtaLink {
  label: string;
  href: string;
}

export interface AboutMeta {
  title: string;
  description: string;
}

export interface AboutStory {
  kicker: string;
  /** ≤8 words */
  h1: string;
  paragraphs: string[];
}

export interface AboutMedia {
  /** alt text for the founder photo — asset itself is CONFIRM in site config */
  photoAlt: string;
  /** caption under the photo/video block */
  caption: string;
}

export interface RefusalItem {
  title: string;
  body: string;
}

export interface AboutRefusals {
  kicker: string;
  heading: string;
  intro: string;
  items: RefusalItem[];
}

export interface StackItem {
  name: string;
  why: string;
}

export interface AboutStack {
  kicker: string;
  heading: string;
  intro: string;
  items: StackItem[];
}

export interface FounderCta {
  kicker: string;
  heading: string;
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

/* ────────────────────────────────────────────────────────────────────────── */

export const aboutMeta: AboutMeta = {
  title: "About — the engineer behind ZSTronics",
  description:
    "ZSTronics is a US LLC founded in 2026: engineering-led automation with published prices, working demos of every service, and a founder who answers the email. Here’s what we run, and what we refuse to do.",
};

export const aboutStory: AboutStory = {
  kicker: "About",
  h1: "Built by an engineer. Priced in the open.",
  paragraphs: [
    // CONFIRM: founder name renders from site.founder.name in src/config/site.ts.
    `ZSTronics is a US LLC founded in 2026 by ${site.founder.name} — ${site.founder.title.toLowerCase()}. There is no sales team. The person who takes your first call is the person who scopes, quotes, and builds your automation.`,
    "The company exists because of a pattern we kept watching $1M–$50M businesses run into: a discovery call just to hear a price, a slide deck instead of a working demo, a logo wall instead of proof, and a finished build nobody on the client’s team can read. The industry treats opacity as a sales tactic. We think it’s the reason so many automation projects die in a drawer.",
    "So this site inverts the rules. Prices are published. Every service has a working demo you can watch before you talk to anyone. The delivery process is public, week by week, with the deliverables named — and a 30-day guarantee we can be held to. If the audit says automation won’t pay off for you, the report says that, and you keep it.",
    "Engineering-led means one more thing: we like boring technology. Self-hosted n8n over per-task fees. A cron job over an LLM when a cron job does it. A spreadsheet you’ll read over a platform you won’t. The clever part of good automation is knowing where the clever parts aren’t needed.",
  ],
};

export const aboutMedia: AboutMedia = {
  // CONFIRM: photo + short video assets per src/config/site.ts before /about goes to ads.
  photoAlt: `${site.founder.name}, ${site.founder.title} of ZSTronics`,
  caption: `${site.founder.name} · ${site.founder.title}`,
};

export const aboutRefusals: AboutRefusals = {
  kicker: "Principles",
  heading: "What we refuse to do",
  intro: "Easier to hold us to than a values page:",
  items: [
    {
      title: "No fake logos, reviews, or results",
      body: "Founded 2026 means no logo wall yet — so there isn’t one. We’d rather show an honestly empty proof page than a decorated one; a single invented artifact would poison everything else on this site.",
    },
    {
      title: "No vague quotes",
      body: "Every quote is fixed, written, and itemized, produced after a free audit. If scope grows, we re-quote before work continues. “It depends” is an answer you’ll only ever get with numbers attached.",
    },
    {
      title: "No lock-in",
      body: "You own the workflows, the documentation, the source code, and the accounts everything runs in. Cancel the care plan and it all keeps running without us. Firing us should be a config change, not a migration.",
    },
    {
      title: "No LLM where a cron job works",
      body: "If a scheduled script does the job for fractions of a cent, we won’t sell you an AI agent for it. Choosing when not to use AI is most of the engineering — and it’s your tool bill we’re choosing with.",
    },
    {
      title: "No launch-and-leave",
      body: "Every build ships with documentation, a Loom walkthrough, alerting, and 30 days of included fixes. An automation that fails silently three weeks after handover is our failure, not yours.",
    },
  ],
};

export const aboutStack: AboutStack = {
  kicker: "Stack",
  heading: "The stack we run",
  intro: "Technical buyers judge a vendor by its tool choices, so here are ours — each with the reason it earned the slot.",
  items: [
    {
      name: "n8n, self-hosted",
      why: "The workflow engine. Self-hosting means no per-task fees — on the order of 100,000 executions a month for the price of a VPS.",
    },
    {
      name: "Claude API",
      why: "The LLM behind agents, email triage, and RAG. API traffic isn’t used to train models — your data stays your data.",
    },
    {
      name: "Postgres",
      why: "One boring, durable database for state, queues, and vectors alike. Twenty years of not losing people’s data.",
    },
    {
      name: "Docker",
      why: "Every deployment rebuilds from a file in a repo, not from memory of what’s on the server.",
    },
    {
      name: "Next.js",
      why: "This site runs on it: statically generated, self-hosted fonts, nothing tracking you before consent.",
    },
    {
      name: "Cal.com",
      why: "Open-source booking. Its webhooks feed the same n8n pipeline we sell — the booking flow is a demo.",
    },
    {
      name: "Resend",
      why: "Transactional email for the 5-minute lead replies we promise. Every reply time is logged, so we can’t quietly miss it.",
    },
    {
      name: "Google Sheets",
      why: "The launch CRM. A spreadsheet the whole team reads beats a platform nobody opens — see “no LLM where a cron job works,” above.",
    },
  ],
};

export const founderCta: FounderCta = {
  kicker: "Next step",
  heading: "Talk to the founder",
  // CONFIRM: name renders from site.founder.name in src/config/site.ts.
  body: `No SDRs, no discovery-call script, no handoff to a “delivery team” after signing. The person on the call is ${site.founder.name} — the same person who scopes, quotes, and builds your automation. Fifteen minutes; you leave knowing what’s automatable and roughly what it costs.`,
  primaryCta: { label: "Book 15 minutes with the founder", href: "/book" },
  secondaryCta: {
    label: "Ask a question on WhatsApp",
    href: waLink("Hi ZSTronics — I read the About page and have a question."),
  },
};

/** Footer/regulatory line — UK-style registration trust move. */
export const aboutRegistration =
  // CONFIRM: exact legal name + registration state per src/config/site.ts.
  `${site.legalName}, registered in the United States.`;
