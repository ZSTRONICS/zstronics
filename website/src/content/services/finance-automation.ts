import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "finance-automation",
  name: "P&L & Finance Automation",
  navLabel: "Finance Automation",
  cluster: "automate-operations",
  heroH1: "Finance automation: close the books in 2 days",
  heroSub:
    "Bank, invoicing, and payroll feeds reconcile themselves into a live P&L — this month’s margin today, not on the 15th of next month. Automation typically cuts close time 25–40%.",
  animation: "pnl",
  problem: {
    heading: "You see your margin 3 weeks too late",
    body: [
      "Half of finance teams take more than 5 business days to close the books. By the time you see last month’s margin, you’re 3 weeks into spending against it — the decisions that needed the number got made on a hunch.",
      "The close itself is export, paste, eyeball: CSVs from the bank, a reconciliation spreadsheet, a highlighter for mismatches. Manual invoice approval averages 9–19 days, and manual processing costs up to 67% more than automated — while a duplicate payment hides in row 340 until someone happens to look.",
      "AR is the same story. Chasing invoices means somebody remembering to write an awkward email. Invoices age not because customers refuse to pay, but because reminder #3 never got sent.",
    ],
  },
  build: {
    heading: "What we build into your back office",
    items: [
      {
        title: "Reconciliation that runs nightly",
        body: "Bank transactions matched against your ledger every night. Mismatches land in Slack with both records side by side — a duplicate payment is a morning alert, not a quarter-end surprise.",
        tools: ["n8n", "Plaid", "QuickBooks", "Slack"],
      },
      {
        title: "Invoice intake + AP approval",
        body: "Claude reads invoices out of your inbox, extracts vendor, amount, and line items, codes them, and routes them for approval — roughly 3-day approvals instead of the 9–19-day manual average (typical for this type of automation).",
        tools: ["Claude", "n8n", "QuickBooks"],
      },
      {
        title: "AR reminders that never slip",
        body: "Escalating reminders keyed to live invoice status in your books. They send on schedule, stop the moment payment lands, and flag the accounts that need an actual phone call.",
        tools: ["n8n", "Xero", "Stripe"],
      },
      {
        title: "A live P&L",
        body: "Bank, invoicing, and payroll feeds pulled into one dashboard that updates daily. This month’s revenue, cost, and margin — today, not on the 15th of next month.",
        tools: ["QuickBooks", "Gusto", "Metabase"],
      },
    ],
  },
  roiMath: {
    line: "2 people × 24 hrs back per close × $50/hr × 12 closes = $28,800/yr — typical build $4–8k",
    note: "Typical for this type of automation — the free audit prices it against your actual close, ledger, and volume.",
  },
  process: [
    {
      step: "Audit — map the close",
      deliverable: "Close-process map: every export, paste, and check, timed and ranked by hours saved",
      week: "Week 1",
    },
    {
      step: "Blueprint — design the data flow",
      deliverable: "Bank-to-ledger-to-dashboard architecture, access list, and a fixed written quote",
      week: "Week 2",
    },
    {
      step: "Build — shadow one close",
      deliverable: "Reconciliation + invoice flows running alongside one manual close, then live",
      week: "Weeks 3–5",
    },
    {
      step: "Evolve — extend the coverage",
      deliverable: "Monitoring, month-end checklist automation, and a care plan from $500/mo",
      week: "Week 6+",
    },
  ],
  faq: [
    {
      q: "What does finance automation cost?",
      a: "Reconciliation or AR chasing alone is a $2–6k fixed build. The full stack — reconciliation, invoice intake, AR, live P&L — typically lands in the $6–20k multi-system band. Fixed written quote after a free audit; ongoing cost is tool fees only, typically $40–180/mo.",
    },
    {
      q: "How fast can this go live? Will it disrupt a close?",
      a: "First automation live in 30 days. We run the new flows alongside one full manual close — your process doesn’t change until the automated numbers match yours. Full close automation typically takes 5–6 weeks end to end.",
    },
    {
      q: "Does it work with QuickBooks, Xero, and our bank?",
      a: "QuickBooks Online and Xero are first-class; bank feeds arrive through Plaid or your bank’s own exports; payroll comes from Gusto or ADP. If part of your ledger is still Excel, that works too — the audit maps your exact stack before we quote.",
    },
    {
      q: "Can the automation touch our money?",
      a: "No. We build with read-only API access wherever possible, approvals always stay with a named human, and nothing moves money — the automation reads, matches, drafts, and reminds. Credentials are encrypted in your own instance, and every account we use can be revoked at handover.",
    },
    {
      q: "What happens after launch?",
      a: "For the first close after go-live, we watch it with you. Mismatch alerts route to your Slack, and fixes in the first 30 days are included. After that, a care plan from $500/mo covers monitoring and month-end tweaks — or your team runs it with the handover docs and Loom walkthroughs.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for finance automation",
    secondary: "See how it works",
  },
  meta: {
    title: "Finance Automation for SMBs | Close the Books in 2 Days",
    description:
      "Automated reconciliation, invoice approval, AR chasing, and a live P&L from QuickBooks or Xero. Close in 2 days, not 5+. Fixed quote, live in 30 days.",
  },
};

export default service;
