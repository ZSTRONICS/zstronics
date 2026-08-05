import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "n8n-automation",
  name: "n8n Workflow Automation",
  navLabel: "n8n Automation",
  cluster: "automate-operations",
  heroH1: "n8n automation: 100,000 runs, no per-task fees",
  heroSub:
    "Self-hosted n8n on your own VPS: 100,000 executions a month for the price of the server, not a Zapier enterprise bill. Every workflow ships with error handling, retry logic, and alerting — automations that fail loudly, not silently.",
  animation: "workflow",
  problem: {
    heading: "Copy-paste is a full-time job you didn’t hire for",
    body: [
      "Somebody on your team spends part of every day moving data between systems that don’t talk. A form comes in, they paste it into the CRM. An order lands, they re-key it into the books. Knowledge workers lose 6–7 hours a week to work like this — the median across McKinsey, Slack, and Salesforce surveys. That’s a full workday, per person, every week.",
      "The per-task platforms punish you at exactly the wrong moment. Automate more on Zapier or Make and the bill climbs with every run — your success gets taxed. Self-hosted n8n flips that: 100,000 executions a month for the price of a $20–40/mo VPS, so the small automations get built too, not just the ones big enough to justify a per-task fee.",
      "And the DIY automations you already have fail silently. A Zap breaks on a Tuesday; nobody notices until a customer asks why they never heard back. We build every workflow to fail loudly — retries first, then an alert with the exact failed record, never a quiet gap in your data.",
    ],
  },
  build: {
    heading: "What we build on n8n",
    items: [
      {
        title: "Lead + CRM pipelines",
        body: "Form fills, ad leads, and inbound emails land in your CRM enriched, deduplicated, and routed — with a Slack alert to the right owner in under a minute. Leads contacted within 5 minutes are 21× more likely to qualify.",
        tools: ["n8n", "HubSpot", "Slack", "Google Sheets"],
      },
      {
        title: "Back-office data sync",
        body: "Orders, invoices, and inventory flow between your store, your books, and your database on their own. One webhook, no copy-paste, every record tagged with its source.",
        tools: ["n8n", "Shopify", "QuickBooks", "Postgres"],
      },
      {
        title: "AI steps inside workflows",
        body: "Claude nodes classify, summarize, extract, and draft mid-flow: invoice data pulled from PDF attachments, inbound requests tagged and routed, replies drafted for a human to approve.",
        tools: ["n8n", "Claude", "Gmail"],
      },
      {
        title: "Self-hosted n8n, run properly",
        body: "Dockerized install on a VPS you own, with backups, encrypted credentials, error alerting, and retry logic on every node. We hand you the keys, the docs, and a Loom walkthrough of every flow.",
        tools: ["n8n", "Docker", "Slack"],
      },
    ],
  },
  roiMath: {
    line: "10 hrs/wk × $40/hr × 52 wks = $20,800/yr recovered — typical build $3–6k",
    note: "Typical for this type of automation, not client results — the free audit replaces these with numbers from your own operation.",
  },
  process: [
    {
      step: "Audit — find the fastest payback",
      deliverable: "Prioritized workflow roadmap with hours-saved math per candidate",
      week: "Week 1",
    },
    {
      step: "Blueprint — design the workflow",
      deliverable: "Node-level flow diagram, access list, and a fixed written quote",
      week: "Week 2",
    },
    {
      step: "Build — wire it, test it, ship it",
      deliverable: "Live n8n workflow with error handling, docs, and a Loom walkthrough",
      week: "Weeks 3–4",
    },
    {
      step: "Evolve — watch it, extend it",
      deliverable: "Monitoring, alerting, and a monthly run report; care plan from $500/mo",
      week: "Week 5+",
    },
  ],
  faq: [
    {
      q: "What does an n8n automation cost?",
      a: "A single workflow runs $2–6k fixed; a multi-system build runs $6–20k. You get a fixed written quote after a free audit — no hourly billing, no surprises. Ongoing cost is tool fees only: typically a $20–40/mo VPS for the n8n instance itself.",
    },
    {
      q: "How fast can the first workflow go live?",
      a: "First automation live in 30 days — that’s the promise the build is scoped around. A single well-defined workflow often ships in 2 weeks; the 30-day clock covers audit, blueprint, and build.",
    },
    {
      q: "Can n8n connect to the tools we already use?",
      a: "Almost certainly. n8n ships hundreds of built-in integrations — HubSpot, QuickBooks, Shopify, Slack, Gmail, and Postgres among them — and its HTTP node talks to anything with an API. The audit includes an integration check against your exact stack.",
    },
    {
      q: "Where does our data live?",
      a: "On your server. Self-hosted n8n runs on a VPS you own; credentials are encrypted inside your instance and nothing routes through a third-party automation cloud. We work through least-privilege accounts you can revoke the day the build ends.",
    },
    {
      q: "What happens when a workflow breaks after launch?",
      a: "It fails loudly. Every workflow ships with retry logic and error alerts to your Slack or email, and the first 30 days of fixes are included. After that, a care plan from $500/mo covers monitoring, fixes, and small changes — or your team runs it with the docs and Loom walkthroughs we hand over.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for n8n automation",
    secondary: "See how it works",
  },
  meta: {
    title: "n8n Automation Agency | Workflows Without Per-Task Fees",
    description:
      "Self-hosted n8n workflows with error handling, retries, and alerting. 100,000 executions a month for the price of a VPS. Fixed quote, live in 30 days.",
  },
};

export default service;
