import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "custom-software",
  name: "Custom SaaS & Internal Tools",
  navLabel: "Custom Software",
  cluster: "build-and-run",
  heroH1: "Custom software that replaces $2–5k/month in subscriptions",
  heroSub:
    "The 20% of features you use daily, none of the 80% you pay for and ignore — spec to working v1 in 4–8 weeks, on a stack any developer can maintain. You keep the source code, the data, and the roadmap.",
  animation: "terminal",
  problem: {
    heading: "The subscription stack is running you",
    body: [
      "Count the seats. A 15-person team routinely pays $2–5k a month across a CRM, a project tracker, a form builder, a scheduling tool, and 4 dashboards — and each one covers maybe 20% of the actual job. The rest of the work lives in exports, copy-paste, and a spreadsheet named FINAL-v7.",
      "Off-the-shelf software is built for the average of 10,000 companies. Your quoting rules, your dispatch board, your approval chain aren’t average — so your team bends the process to fit the tool, and the gaps get patched with more subscriptions. Per-seat pricing means the bill grows every time you hire, and at every renewal the price goes up while the export button gets harder to find.",
      "At $3k a month that’s $36,000 a year — rent, forever, on software that was never yours. A custom internal tool costs about one year of that spend. Then it’s paid for.",
    ],
  },
  build: {
    heading: "What we build",
    items: [
      {
        title: "Internal tools shaped to your workflow",
        body: "Quoting calculators, dispatch boards, client portals, approval flows — the screens your team actually needs, in the order they actually work. Built on Next.js and Postgres, deployed to your own cloud account.",
        tools: ["Next.js", "TypeScript", "Postgres"],
      },
      {
        title: "Owned replacements for per-seat SaaS",
        body: "We take the 2–3 subscriptions doing the least for the most money and replace them with one tool you own. Flat hosting cost — typically under $50/mo — no matter how many people log in.",
        tools: ["React", "Postgres", "Docker"],
      },
      {
        title: "Integrations with the tools you keep",
        body: "QuickBooks stays. HubSpot stays. The new tool talks to both — invoices post themselves, deals sync, alerts land in Slack. One webhook, no copy-paste.",
        tools: ["QuickBooks", "HubSpot", "Slack", "Stripe"],
      },
      {
        title: "AI features where they pay for themselves",
        body: "Document parsing, reply drafting, record classification — wired in with the Claude API only where the time saved beats the token cost. No badge on the homepage, just fewer manual steps.",
        tools: ["Claude", "n8n"],
      },
    ],
  },
  roiMath: {
    line: "$3,000/mo in per-seat subscriptions replaced × 12 = $36,000/yr — typical build $15–25k, hosting under $50/mo.",
    note: "Typical for this type of automation — your audit prices your exact stack.",
  },
  process: [
    {
      step: "Audit — price the subscription stack",
      deliverable: "Tool-by-tool cost map and a build-vs-buy call on each subscription",
      week: "Week 1",
    },
    {
      step: "Blueprint — spec the screens",
      deliverable: "Clickable spec — screens, data model, integrations — plus a fixed-price quote",
      week: "Week 2",
    },
    {
      step: "Build — ship v1 in slices",
      deliverable: "Working v1 in staging by week 5, in production by week 8, demoed to you every Friday",
      week: "Weeks 3–8",
    },
    {
      step: "Evolve — iterate on real usage",
      deliverable: "Source code in your GitHub, docs, training, and a monthly iteration plan",
      week: "Week 9+",
    },
  ],
  faq: [
    {
      q: "What does custom software cost?",
      a: "Builds start at $15k fixed, quoted in writing after the audit. Compare that against the subscription line it deletes: $2–5k/mo is $24–60k a year, every year. Ongoing cost after launch is hosting — typically under $50/mo.",
    },
    {
      q: "How long until my team can use it?",
      a: "Working v1 in 4–8 weeks. We ship the highest-value screen first — most teams are doing real work in the tool by week 5 while we finish the rest.",
    },
    {
      q: "What stack do you build on?",
      a: "Next.js, TypeScript, and Postgres in Docker — deliberately boring, hireable technology. Any competent developer can maintain it, which is the point: no exotic framework holds your business hostage.",
    },
    {
      q: "Who owns the code and the data?",
      a: "You do — fully. The repo lives in your GitHub organization, the database in your cloud account, the domain in your registrar. If we disappeared tomorrow, everything keeps running and any developer can pick it up.",
    },
    {
      q: "What happens after launch?",
      a: "30 days of included fixes, then your choice: a care plan from $500/mo for changes and monitoring, or a handover with docs and a recorded walkthrough so your team runs it. No lock-in either way.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for custom software",
    secondary: "See how it works",
  },
  meta: {
    title: "Custom Software & Internal Tools | ZSTronics",
    description:
      "Replace $2–5k/month of per-seat subscriptions with software you own. Spec to working v1 in 4–8 weeks — you keep the source code, the data, and the roadmap.",
  },
};

export default service;
