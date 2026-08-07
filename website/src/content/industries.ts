/**
 * `/industries` — the vertical slice through the service catalogue.
 *
 * The catalogue is organised by capability (`src/content/services`); this is
 * the same work indexed by who buys it. Every industry maps to real service
 * slugs — never invent a service here.
 *
 * Copy law: .claude/skills/zst-copy/SKILL.md. Unowned metrics carry the
 * "typical for this type of automation" label. No client names, ever.
 */

import type { GlyphName } from "@/components/ui/Glyph";

export interface IndustryBuild {
  title: string;
  body: string;
  tools: string[];
}

export interface Industry {
  id: string;
  name: string;
  /** who this actually is, in their words */
  who: string;
  icon: GlyphName;
  /** the specific expensive problem — 2 sentences, no throat-clearing */
  pain: string;
  builds: IndustryBuild[];
  /** service slugs from src/content/services — must resolve */
  services: string[];
  /** one metric, labelled */
  metric: string;
}

export interface IndustriesMeta {
  title: string;
  description: string;
}

export const industriesMeta: IndustriesMeta = {
  title: "Industries — Automation by What You Actually Do",
  description:
    "The same 15 builds indexed by who buys them: professional services, field services, e-commerce, and operations-heavy SMBs. Each with the first automation we'd ship and what it costs.",
};

export const industriesHero = {
  kicker: "Industries",
  h1: "Same engine. Different first build.",
  sub: "The service pages are organised by capability. This page is the same work sorted by who you are — and which automation we'd ship first if you called tomorrow.",
};

export const industries: Industry[] = [
  {
    id: "professional-services",
    name: "Professional services",
    who: "Agencies, consultancies, law firms, accounting practices — 10–80 people, billing time.",
    icon: "briefcase",
    pain: "Your margin leaks between the work and the paperwork: scoping a proposal takes a partner half a day, project status lives in three people’s heads, and nobody bills for the hour spent hunting last quarter’s SOW. Every one of those tasks is repetitive, rule-based, and done by your most expensive people.",
    builds: [
      {
        title: "Proposal and SOW drafting",
        body: "Intake form to first-draft proposal: scope pulled from your template library, pricing from your rate card, terms from the last one that closed. A human edits and sends — the blank page is gone.",
        tools: ["Claude", "n8n", "Google Docs"],
      },
      {
        title: "Client status without the status meeting",
        body: "Project data from your PM tool becomes a weekly client update, drafted and queued for approval every Friday. Nobody writes it from scratch, and nobody forgets.",
        tools: ["n8n", "Slack", "HubSpot"],
      },
      {
        title: "A Company Brain over past work",
        body: "Every SOW, deliverable, and post-mortem indexed and answerable with citations. “What did we quote for a migration this size?” gets an answer in seconds, sourced.",
        tools: ["Claude", "Postgres", "RAG"],
      },
    ],
    services: ["company-brain", "sop-automation", "email-automation", "ai-pod"],
    metric:
      "Knowledge workers lose 1.8 hours a day hunting for information — typical for this type of automation.",
  },
  {
    id: "field-services",
    name: "Field services",
    who: "HVAC, plumbing, electrical, security, cleaning — dispatchers, technicians, and a phone that never stops.",
    icon: "clock",
    pain: "The job is won or lost on the phone, and the phone rings while everyone is on a roof. A missed call is not a missed message — it is a customer calling the next company on the list, and they usually book with whoever answers first.",
    builds: [
      {
        title: "A voice agent that answers every call",
        body: "Picks up on the first ring at 2 am and on Sundays, qualifies the job, books the slot into your calendar, and escalates a genuine emergency to a human phone.",
        tools: ["Twilio", "Claude", "Cal.com"],
      },
      {
        title: "Missed-call recovery inside 60 seconds",
        body: "Any call that does go unanswered triggers an instant text with a booking link, so the lead is re-engaged before they finish dialling your competitor.",
        tools: ["Twilio", "n8n"],
      },
      {
        title: "Dispatch and follow-up automation",
        body: "Job assigned, technician notified, customer sent an arrival window, invoice raised on completion, review requested two days later. One workflow, no dispatcher retyping anything.",
        tools: ["n8n", "QuickBooks", "Slack"],
      },
    ],
    services: ["voice-agents", "lead-gen", "n8n-automation", "sop-automation"],
    metric:
      "Small businesses miss 62% of their calls, and AI voice runs about $0.08 a minute against $7+ per human-handled call — typical for this type of automation.",
  },
  {
    id: "ecommerce",
    name: "E-commerce and retail",
    who: "DTC brands and multi-channel retailers doing real volume, where support scales with orders.",
    icon: "spark",
    pain: "Support headcount grows in lockstep with revenue, and most of what your team answers is “where is my order”. Meanwhile refunds, returns, and stock questions each cost a human four systems and six minutes.",
    builds: [
      {
        title: "Order and support co-pilot",
        body: "Answers order-status, shipping, and returns questions from live Shopify data in under a second — in any language, at any hour, with a clean handoff to a person when it matters.",
        tools: ["Claude", "Shopify", "Zendesk"],
      },
      {
        title: "Return and refund triage",
        body: "Policy checked, decision drafted, refund issued inside a hard limit; anything unusual goes to a human with one-tap approval and a full audit log.",
        tools: ["Stripe", "n8n", "Slack"],
      },
      {
        title: "Retention flows that run themselves",
        body: "Post-purchase sequences, win-backs, and review requests triggered by real order events rather than a marketer remembering to schedule them.",
        tools: ["n8n", "Resend", "Shopify"],
      },
    ],
    services: ["chatbots", "ai-agents", "email-automation", "lead-gen"],
    metric:
      "Around 65% of routine questions resolve with zero staff time — typical for this type of automation.",
  },
  {
    id: "operations-heavy",
    name: "Operations-heavy SMBs",
    who: "Distribution, logistics, light manufacturing, construction — where the real system of record is a spreadsheet.",
    icon: "router",
    pain: "Six spreadsheets, four logins, and one person who understands how it all fits together. The month-end close takes a week because data is copied between systems by hand, and every copy is a chance to be wrong.",
    builds: [
      {
        title: "Document intake that reads the paperwork",
        body: "Invoices, POs, and delivery notes arrive by email, get read, matched against the order, and posted to your books — with anything ambiguous queued for a human.",
        tools: ["Claude", "n8n", "QuickBooks"],
      },
      {
        title: "A P&L that updates itself",
        body: "Bank, invoicing, and payroll feeds reconciled continuously, so you see this month’s margin today instead of on the 15th of next month.",
        tools: ["QuickBooks", "Xero", "Postgres"],
      },
      {
        title: "SOPs that execute instead of sitting in a PDF",
        body: "Your written process becomes a running checklist: software does steps 1–7, a named human approves step 8, and every run is logged.",
        tools: ["n8n", "Slack", "Google Sheets"],
      },
    ],
    services: ["finance-automation", "rag", "sop-automation", "erp"],
    metric:
      "Closing the books in 2 days instead of 5+, and 6–7 hours a week back per person — typical for this type of automation.",
  },
];

export const industriesCta = {
  heading: "Not sure which one you are?",
  body: "Most businesses sit across two of these. The free audit inventories your actual recurring tasks and puts a payback number on each — then we start with the top of that list.",
  primaryCta: { label: "Get my free automation audit", href: "/audit" },
  secondaryCta: { label: "See all 15 services", href: "/services" },
};
