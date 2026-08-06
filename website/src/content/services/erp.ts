import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "erp",
  name: "ERP Implementation",
  navLabel: "ERP",
  cluster: "build-and-run",
  heroH1: "ERP implementation in weeks, not 18 months",
  heroSub:
    "One system of record for inventory, orders, invoicing, and reporting — implemented on open platforms like Odoo and ERPNext, scoped to the modules you actually run. No per-user licenses, no consultant army.",
  animation: "workflow",
  problem: {
    heading: "Six spreadsheets pretending to be a system",
    body: [
      "Stock lives in one sheet, order status in another, invoices in QuickBooks, the price list in someone’s inbox. Every order gets re-keyed 3 times — sales to fulfillment to invoice — and every re-key is a chance to ship the wrong thing or bill the wrong amount.",
      "Simple questions become projects. “What’s our margin on this product line?” means 4 exports, a chain of VLOOKUPs, and an afternoon you didn’t have — and by the time the answer arrives, it’s last month’s answer. Multi-entity consolidations that should be a report take 15+ days of manual reconciliation.",
      "The standard fix is its own trap: an enterprise ERP with per-user licenses, an 18-month rollout plan, and consultants billing by the hour to configure 60 modules when you run 6. Mid-size businesses don’t fail at ERP because they aren’t ready — they fail because they bought the wrong size.",
    ],
  },
  build: {
    heading: "What we implement",
    items: [
      {
        title: "Odoo or ERPNext, scoped to what you run",
        body: "Inventory, sales, purchasing, invoicing, reporting — the modules your operation uses, configured to your workflow, and nothing else. Open-source platforms: no per-user fees, full data access, self-hosted or managed.",
        tools: ["Odoo", "ERPNext", "Postgres"],
      },
      {
        title: "Migration that reconciles, not just imports",
        body: "We clean and dedupe your customers, SKUs, and open orders from spreadsheets, QuickBooks, or Xero — then parallel-run the new system against the old until the numbers match to the cent.",
        tools: ["QuickBooks", "Xero", "Google Sheets"],
      },
      {
        title: "Integrations so the ERP isn’t an island",
        body: "Shopify orders flow in on their own, invoices post to accounting, low-stock alerts land in Slack — wired through n8n so every connection has retry logic and fails loudly, not silently.",
        tools: ["Shopify", "n8n", "Slack"],
      },
      {
        title: "Reports that answer the margin question",
        body: "Margin by product line, stock cover in days, AR aging, cash position — live dashboards on your real data, so “how are we doing?” is a glance, not a project.",
        tools: ["Metabase", "Postgres"],
      },
    ],
  },
  roiMath: {
    line: "15 hrs/wk of re-keying and reconciliation × $35/hr × 52 = $27,300/yr recovered — typical implementation $6–20k.",
    note: "Typical for this type of automation — the audit counts your actual hours.",
  },
  process: [
    {
      step: "Audit — map every order and invoice",
      deliverable: "Process map of every order, invoice, and stock movement — plus a module shortlist and fixed quote",
      week: "Week 1",
    },
    {
      step: "Blueprint — pilot with your real data",
      deliverable: "Pilot instance loaded with your real SKUs and a week of real orders",
      week: "Weeks 2–3",
    },
    {
      step: "Build — migrate, reconcile, cut over",
      deliverable: "Full migration, integrations, team training, and a reconciled parallel run before cutover",
      week: "Weeks 4–8",
    },
    {
      step: "Evolve — extend module by module",
      deliverable: "Monthly tuning: new reports, next modules, workflow refinements as the team settles in",
      week: "Week 9+",
    },
  ],
  faq: [
    {
      q: "What does an ERP implementation cost?",
      a: "Typically $6–20k fixed, quoted in writing after the free audit. Because Odoo and ERPNext are open source, there are no per-user licenses — ongoing cost is hosting and tool fees, usually $40–180/mo total.",
    },
    {
      q: "Everyone says ERP takes a year. Why do you say weeks?",
      a: "Because we implement 6 modules, not 60. Scoping to what you actually run — and loading your real data into a pilot by week 2 — gets most teams to full cutover in 6–10 weeks. The 18-month rollouts are enterprises customizing everything for everyone.",
    },
    {
      q: "Why Odoo or ERPNext instead of NetSuite or SAP?",
      a: "No per-user licensing, source-code access, and your data sits in a Postgres database you can query directly. For a $1–50M business they cover inventory, orders, and accounting without the enterprise price tag. And if the audit shows you genuinely need NetSuite, we’ll say so — you keep the roadmap either way.",
    },
    {
      q: "What happens to our data during the migration?",
      a: "Your spreadsheets and QuickBooks stay untouched until cutover — we work from copies, parallel-run both systems, and switch only when they reconcile. Data lives in your own hosting account with least-privilege access and daily backups from day one.",
    },
    {
      q: "What happens after go-live?",
      a: "30 days of hands-on support while the team settles in, plus admin training and written runbooks. After that: a care plan from $500/mo, or your team runs it — the platform is open source, so you’re never locked to us.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for ERP implementation",
    secondary: "See how it works",
  },
  meta: {
    title: "ERP Implementation in Weeks — Odoo & ERPNext | ZSTronics",
    description:
      "One system of record for inventory, orders, and invoicing — Odoo or ERPNext implemented in weeks, not 18 months. No per-user fees. Fixed written quote.",
  },
};

export default service;
