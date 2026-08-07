import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "ai-pod",
  name: "AI Delivery Pod",
  navLabel: "AI Delivery Pod",
  cluster: "build-and-run",
  heroH1: "AI delivery pod: production in 6 weeks",
  heroSub:
    "One use case, one KPI written down before any code, live on real records inside 30 days and measured against that number by week 6 — then the next use case gets scoped. The pod is a principal engineer plus Claude-based agents doing the repetitive build work, quoted as a fixed number against our published $6–20k band, never billed by the hour.",
  animation: "grafana",
  problem: {
    heading: "The pilot works. It just never ships.",
    body: [
      "Most AI work stops one step short of the business. The demo answers correctly in a sandbox, everyone nods, and then it sits there — because nobody named an owner, nobody agreed which number it had to move, and it was never wired into the system where the work actually happens. MIT’s 2025 GenAI Divide study put the share of enterprise AI pilots with no measurable P&L impact at roughly 95%.",
      "The second failure is capacity. Your engineers already have a roadmap, and “add AI” lands on top of it as something to squeeze in between releases. Six months later the pilot is still a pilot, two model generations have passed, and the internal case for spending more has quietly died.",
      "The third is the shape of the invoice. Time-and-materials work has no natural stopping point: scope widens, discovery runs for weeks, and the bill grows while nothing reaches a real user. Fixed scope with a written acceptance test is the fix — you know exactly what you are buying, and the risk of estimating it wrong sits with us.",
    ],
  },
  build: {
    heading: "What a pod actually is",
    items: [
      {
        title: "A KPI agreed before any code",
        body: "Week zero produces one sentence both sides sign: the number this build has to move, how it is measured, and what counts as done. It goes on a dashboard fed by Postgres on day one, so the week-6 result is a reading, not an opinion.",
        tools: ["Grafana", "Postgres", "n8n"],
      },
      {
        title: "One principal engineer, no rotating bench",
        body: "The person who scopes the work builds it and hands it over. Claude-based agents write the boilerplate, tests, and evals; the engineer owns every decision about data, guardrails, and what is allowed to go live.",
        tools: ["Claude", "n8n", "Docker"],
      },
      {
        title: "Shipped into the real workflow",
        body: "Launch means your team using it on live records — wired into HubSpot, QuickBooks, Slack, or whatever runs the process, with permissions, error handling, and a rollback path agreed before switch-on.",
        tools: ["HubSpot", "QuickBooks", "Slack"],
      },
      {
        title: "Handover, then the next use case",
        body: "Week 6 ships the runbook, a Loom walkthrough, and the accounts everything runs in — all yours. The KPI reading is what decides whether use case two is worth starting; if it is not, we say so.",
        tools: ["Docker", "Postgres", "Grafana"],
      },
    ],
  },
  roiMath: {
    line: "20 hrs/wk of manual process work × $40/hr × 52 = $41,600/yr recovered — typical pod use case $6–20k.",
    note: "Hour counts are medians for ops teams this size, typical for this type of automation — the free audit replaces them with the real numbers from your process, and the KPI is set from those.",
  },
  process: [
    {
      step: "Audit",
      deliverable:
        "Use case picked from your process list, data access checked, KPI and acceptance test written, fixed quote issued — or a walk-away if the math doesn’t work",
      week: "Week 0 · 3 days",
    },
    {
      step: "Blueprint",
      deliverable:
        "Architecture and integration map, guardrails and approval gates, rollback plan, and the monthly tool-cost forecast — signed off before build starts",
      week: "Week 1",
    },
    {
      step: "Build",
      deliverable:
        "Working system in production on real records by day 30, with retries, alerting, and evals wired in from the first run",
      week: "Weeks 2-4",
    },
    {
      step: "Evolve",
      deliverable:
        "KPI measured against the week-0 number, team trained, runbook and accounts handed over, next use case scoped",
      week: "Weeks 5-6",
    },
  ],
  faq: [
    {
      q: "What does an AI delivery pod cost?",
      a: "Each use case is a fixed number quoted against the published bands: a single-workflow case runs $2–6k, a multi-system one $6–20k. No hourly billing, and no discovery invoice — the audit that produces the quote is free. After launch you pay tool and model costs, typically $40–180/mo, plus an optional care plan from $500/mo.",
    },
    {
      q: "How is this different from an agency team?",
      a: "You meet the engineer who builds it, and that doesn’t change mid-project. There is no account-manager layer, no juniors learning on your budget, and no bench to keep busy — which is also why we take on three builds a month and will tell you straight when the next slot opens.",
    },
    {
      q: "What if the KPI doesn’t move?",
      a: "Two things are guaranteed: the first automation is live in production within 30 days of kickoff or the build isn’t billed, and the KPI is measured and reported honestly — including when the reading disappoints. The business outcome itself isn’t guaranteed, because it depends on your volumes and your team. If the week-0 math says automation won’t pay off, we say so before you spend anything.",
    },
    {
      q: "Which use case goes first?",
      a: "The one with the most repetition, the cleanest data access, and an owner who wants it. The free audit inventories your recurring tasks and puts a payback number on each; the first sprint takes the top of that list, not the most interesting AI problem.",
    },
    {
      q: "What happens after week 6?",
      a: "You own the code, prompts, dashboards, documentation, and the accounts they run in — cancel everything and it keeps running. Most teams scope the next use case straight away; some take the runbook, run it themselves, and come back when the scope grows.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for a 6-week pod sprint",
    secondary: "See the 6-week cadence",
  },
  meta: {
    title: "AI Delivery Pod — Production AI in 6 Weeks | ZSTronics",
    description:
      "One AI use case, one KPI agreed before build starts, live in production inside 30 days and measured by week 6. Fixed written quote against published bands — never hourly.",
  },
};

export default service;
