import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "email-automation",
  name: "Email Automation",
  navLabel: "Email Automation",
  cluster: "automate-operations",
  heroH1: "Email automation: first reply in 30 seconds",
  heroSub:
    "AI triage reads, tags, and drafts every reply inside Gmail or Outlook — your team approves and sends. Built on n8n + Claude; first responses drop from hours to seconds, and 78% of buyers pick the first responder.",
  animation: "email",
  problem: {
    heading: "Your inbox is a queue nobody manages",
    body: [
      "The average B2B lead waits 42 hours for a reply — and 38% never hear back at all. Meanwhile 78% of buyers pick the company that responds first. If your first reply takes 6 hours, the deal was decided before anyone opened the thread.",
      "Inside the inbox, triage is invisible work. Someone reads every message just to decide who handles it. Order status, invoice copies, “did you get my form?” — around 65% of routine inquiries can resolve with no human touch (typical for this type of automation). Your team answers them by hand anyway, roughly 2 hours a day per rep.",
      "And follow-ups run on memory. A quote goes out, the rep means to chase it Thursday, Thursday gets busy. Sequences that fire on behavior — opened but didn’t reply, quiet for 3 days — never forget and never take PTO.",
    ],
  },
  build: {
    heading: "What we build into your inbox",
    items: [
      {
        title: "Inbox triage + routing",
        body: "Every inbound email classified in seconds — sales, support, billing, spam — then tagged, assigned to an owner, and Slack-alerted when it’s urgent. The unread pile becomes a routed queue.",
        tools: ["n8n", "Claude", "Gmail", "Slack"],
      },
      {
        title: "AI-drafted replies, human-approved",
        body: "Claude drafts responses in your voice, grounded in your docs and pricing, and drops them in the drafts folder. Your team reviews, edits, sends. Auto-send only for categories you explicitly approve.",
        tools: ["Claude", "Gmail", "Outlook"],
      },
      {
        title: "Behavior-based follow-up sequences",
        body: "Reminders fire on what the lead actually did — opened the quote, went quiet for 3 days — not on a rep’s memory. Every touch logged to the CRM with its trigger.",
        tools: ["n8n", "HubSpot", "Resend"],
      },
      {
        title: "Order + invoice auto-answers",
        body: "“Where’s my order?” and “resend the invoice” answer themselves with live data pulled from your store and your books — no human in the loop for lookups a machine can do.",
        tools: ["n8n", "Shopify", "QuickBooks"],
      },
    ],
  },
  roiMath: {
    line: "2 hrs/day × $40/hr × 250 workdays = $20,000/yr per inbox — typical build $3–6k",
    note: "Typical for this type of automation — the inbox audit swaps these for your real volume, categories, and response times.",
  },
  process: [
    {
      step: "Audit — read the inbox data",
      deliverable: "Inbox breakdown: volume by category, current first-reply times, automation candidates",
      week: "Week 1",
    },
    {
      step: "Blueprint — design the triage",
      deliverable: "Triage taxonomy, draft-approval flow, escalation rules, and a fixed written quote",
      week: "Week 2",
    },
    {
      step: "Build — shadow mode first",
      deliverable: "Triage + drafting live in shadow mode on real mail, then switched on category by category",
      week: "Weeks 3–4",
    },
    {
      step: "Evolve — tune the accuracy",
      deliverable: "Weekly accuracy review, new categories, monthly volume + response-time report",
      week: "Week 5+",
    },
  ],
  faq: [
    {
      q: "What does email automation cost?",
      a: "Triage plus AI drafting is typically a $3–6k fixed build; adding behavior-based sequences and CRM logging moves it toward the $6–20k multi-system band. You get a fixed written quote after a free audit. Ongoing cost is tool fees only — typically $40–180/mo including AI usage.",
    },
    {
      q: "How long before it’s handling real email?",
      a: "Live in 30 days. Shadow mode starts around week 3: the system tags and drafts while your team works normally, so you see its accuracy on your actual messages before a single email sends.",
    },
    {
      q: "Does it work with Gmail and Outlook?",
      a: "Yes — Gmail, Google Workspace, Outlook, and Microsoft 365, through their official APIs. Drafts appear in your normal drafts folder, so approval happens where your team already works. Help-desk tools like Zendesk or Front slot in the same way.",
    },
    {
      q: "Is our email safe? Does the AI train on it?",
      a: "Messages are processed through API calls, and on the Anthropic API business data is not used to train models by default. Credentials stay encrypted in your own self-hosted n8n instance, and we work through scoped accounts you can revoke at any time.",
    },
    {
      q: "What happens after launch — does it start sending on its own?",
      a: "Only where you say so. Everything starts human-approved; once a category holds its accuracy for a few weeks, you can flip it to auto-send — order lookups first, judgment calls never. We review accuracy weekly for the first month, then a care plan from $500/mo keeps tuning it.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for email automation",
    secondary: "See how it works",
  },
  meta: {
    title: "Email Automation Agency | First Reply in 30 Seconds",
    description:
      "AI email triage that reads, tags, and drafts every reply for human approval. Built on n8n + Claude in Gmail or Outlook. Fixed quote, live in 30 days.",
  },
};

export default service;
