import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "ai-agents",
  name: "AI Agents",
  navLabel: "AI Agents",
  cluster: "know-everything",
  heroH1: "AI agents: the queue cleared by 9 am",
  heroSub:
    "Built on Claude and wired into your CRM, helpdesk, and invoicing: agents that update the record, issue the refund, chase the invoice — and ask a human before anything unusual. AI-assisted teams handle up to 33% more tickets per hour (typical for this type of automation).",
  animation: "agents",
  problem: {
    heading: "Your team is the integration layer",
    body: [
      "The queue never sleeps. Tickets, refund requests, overdue invoices, and CRM updates pile up overnight and across weekends, so every morning starts with digging out instead of moving forward. Across 2026 surveys, knowledge workers lose 6–7 hours a week to exactly this class of repetitive task.",
      "Chatbots made it worse in one specific way: the AI tells the customer “your refund is on the way”, and a human still has to open Stripe, find the charge, issue the refund, update HubSpot, and close the ticket. Four systems, one copy-paste each, every single time. Each handoff is a delay and a chance to fat-finger an amount.",
      "The reason most teams haven’t handed this to an agent is sensible: fear of what an unsupervised AI might do. That fear is a design requirement, not a blocker — agents should act inside hard limits, ask permission outside them, and log every action they take.",
    ],
  },
  build: {
    heading: "What we build",
    items: [
      {
        title: "Queue-working agents",
        body: "Claude-based agents connected to your helpdesk and inbox: they triage, resolve routine items end-to-end, and leave a draft for approval on anything ambiguous. The overnight queue is worked before your team logs in.",
        tools: ["Claude", "Zendesk", "Gmail"],
      },
      {
        title: "Action layer with hard guardrails",
        body: "Every action the agent can take is allowlisted with limits — refunds under $200 run themselves, anything above pings a human in Slack for one-tap approval. Every action lands in an audit log in Postgres.",
        tools: ["Slack", "Postgres", "n8n"],
      },
      {
        title: "Integrations that do the writing",
        body: "The agent updates HubSpot, issues Stripe refunds, and chases QuickBooks or Xero invoices through their real APIs — no browser puppeteering, no brittle screen-scraping.",
        tools: ["HubSpot", "Stripe", "QuickBooks", "Xero"],
      },
      {
        title: "Monitoring + escalation",
        body: "A dashboard of actions taken, approvals pending, and exceptions escalated to humans; alerts fire when the agent is stuck or a system is down. You always know what it did and why.",
        tools: ["Grafana", "n8n", "Slack"],
      },
    ],
  },
  roiMath: {
    line: "15 hrs/wk of queue work × $40/hr × 52 = $31,200/yr recovered — typical build $6–20k.",
    note: "Queue-hour figures are medians for ops teams this size, typical for this type of automation — the audit replaces them with your queue’s real numbers.",
  },
  process: [
    {
      step: "Audit",
      deliverable: "Task inventory: which queue items an agent can own end-to-end, which need approval, and which stay human",
      week: "Week 1",
    },
    {
      step: "Blueprint",
      deliverable: "Agent spec: the tools it may call, action limits, approval rules, escalation paths, and the metrics that define done",
      week: "Week 2",
    },
    {
      step: "Build",
      deliverable: "Agent live on one queue in draft-for-approval mode, then acting autonomously inside its limits",
      week: "Weeks 3-5",
    },
    {
      step: "Evolve",
      deliverable: "Weekly action-log review, guardrails widened as trust builds, and new task types added to the agent’s scope",
      week: "Week 6+",
    },
  ],
  faq: [
    {
      q: "What does an AI agent build cost?",
      a: "A single-queue agent with 1–2 integrations runs $2–6k; most builds — multiple systems, approval flows, monitoring — land in the $6–20k band. Fixed written quote after a free audit. Ongoing cost is model usage plus hosting, typically $40–180/mo.",
    },
    {
      q: "How long until the agent is doing real work?",
      a: "It works in draft-for-approval mode inside 30 days: the agent does the task, a human clicks approve. Once its approval rate holds above 95% for 2 weeks, we widen the limits and it runs those tasks itself.",
    },
    {
      q: "Which systems can agents act in?",
      a: "HubSpot, Salesforce, Zendesk, Stripe, QuickBooks, Xero, Gmail, Slack, and Google Sheets are standard; anything with an API is fair game. n8n handles the plumbing, so adding a system later doesn’t mean rebuilding the agent.",
    },
    {
      q: "What stops the agent from doing something it shouldn’t?",
      a: "Allowlisted actions with hard limits, human approval for anything outside them, a full audit log, and a kill switch that pauses the agent instantly. Data-wise: API calls run under commercial terms and aren’t used to train models, and credentials stay in your own infrastructure.",
    },
    {
      q: "What happens after launch?",
      a: "You own the code, prompts, and logs, with documentation and a walkthrough. A care plan from $500/mo covers weekly log reviews, guardrail tuning, and new capabilities — or your team runs it and books us when the scope grows.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for an AI agent build",
    secondary: "See how we build it",
  },
  meta: {
    title: "AI Agents That Act: CRM, Refunds, Invoices | ZSTronics",
    description:
      "We build AI agents on Claude that update HubSpot, issue Stripe refunds, and chase invoices — inside guardrails, with audit logs. Fixed quote after a free audit.",
  },
};

export default service;
