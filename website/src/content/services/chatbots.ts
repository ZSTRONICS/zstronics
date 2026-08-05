import type { ServiceContent } from './types';

const service: ServiceContent = {
  slug: 'chatbots',
  name: 'AI Chatbots',
  navLabel: 'Chatbots',
  cluster: 'talk-to-customers',
  heroH1: 'AI chatbots that answer in under 1 second',
  heroSub:
    'Trained on your docs and pricing — not a canned FAQ script — it answers at 3 am, in any language, books the call, and captures the lead. Resolving ~65% of routine questions with zero staff time is typical for this type of automation.',
  animation: 'chatbot',
  problem: {
    heading: '168 hours of questions. 40 hours of answers.',
    body: [
      'There are 168 hours in a week and your team covers about 40 of them. For the other 128 — evenings, weekends, 3 am — every visitor asking about pricing, turnaround, or “do you work with X” hits a contact form and waits. Most don’t wait: they open the next tab in the search results.',
      'The questions themselves aren’t hard. Pull your chat logs and inbox and you’ll find the same 20–25 questions on repeat — roughly 65% of what your team answers by hand is routine (typical for this type of automation). That’s paid staff time spent retyping answers that already exist in your docs.',
      'Generic chat widgets made this worse: canned FAQ loops taught everyone to hate chatbots. The fix isn’t a louder script — it’s a bot trained on your actual documents and price list, with real exits: book a call, leave a lead, reach a human.',
    ],
  },
  build: {
    heading: 'What we build — and wire into your stack',
    items: [
      {
        title: 'A concierge trained on your docs and pricing',
        body:
          'We index your real material — service pages, price list, policies, past email answers — so the bot replies with your facts, in your tone. Pricing answers come from a locked table, never improvised, and anything off-script gets an honest “let me get a human.”',
        tools: ['Claude', 'Postgres + pgvector', 'Notion', 'Google Drive'],
      },
      {
        title: 'Actions, not just answers',
        body:
          'The bot books calls straight into your calendar, writes qualified leads into the CRM, and opens WhatsApp with context pre-filled. Every conversation ends at one of three exits — lead captured, call booked, or human reached. No dead ends.',
        tools: ['Cal.com', 'HubSpot', 'WhatsApp', 'n8n'],
      },
      {
        title: 'Human handoff with the full transcript',
        body:
          'When the bot hands off, your team gets the whole conversation in Slack — no “can you repeat that?” for the visitor. Every chat is logged and tagged, so you can see what people actually ask and fix the page that keeps confusing them.',
        tools: ['Slack', 'Google Sheets', 'n8n'],
      },
      {
        title: 'Guardrails your lawyer will like',
        body:
          'Rate limiting, a capped token budget, PII scrubbed before storage, and a system prompt that never leaves the server. The bot can’t be talked into discounts, legal advice, or answers outside your docs.',
        tools: ['Claude Haiku', 'Upstash', 'Vercel'],
      },
    ],
  },
  roiMath: {
    line: '10 hrs/wk of repeat answers × $25/hr × 52 = $13,000/yr recovered — typical build $2.5–6k',
    note: 'Typical for this type of automation — the free audit runs this math on your real chat and email volume.',
  },
  process: [
    {
      step: 'Audit',
      deliverable:
        'Top-25 question inventory from your real inbox and chat logs, ranked by volume, with the 5 highest-value automations flagged',
      week: 'Week 1',
    },
    {
      step: 'Blueprint',
      deliverable:
        'Conversation flows, tone rules, escalation paths, and the integration map (calendar, CRM, WhatsApp) — signed off before we build',
      week: 'Week 2',
    },
    {
      step: 'Build',
      deliverable:
        'The bot live on your site: trained on your docs, wired to Cal.com and your CRM, tested against 100 real past conversations',
      week: 'Weeks 3–4',
    },
    {
      step: 'Evolve',
      deliverable:
        'Monthly transcript review: unanswered questions become new intents, and you see exactly what visitors ask — and where they get stuck',
      week: 'Week 5+',
    },
  ],
  faq: [
    {
      q: 'What does a chatbot build cost?',
      a: 'Most chatbot builds land at $2.5–6k fixed, quoted in writing after a free audit. Ongoing cost is tool fees only — typically $20–80/mo for hosting and LLM usage with prompt caching. No per-seat fees, no retainer required.',
    },
    {
      q: 'How long until it’s live on my site?',
      a: '2–4 weeks from kickoff. Week 1 is the audit of your real questions, week 2 the flow design you sign off, weeks 3–4 the build and testing. If a first version isn’t live in 30 days, you don’t pay.',
    },
    {
      q: 'What tools is it built on?',
      a: 'Claude for language, Postgres + pgvector for your document index, n8n for actions like CRM writes and notifications, Cal.com for booking. Every account is in your name — no black box, and firing us doesn’t kill the bot.',
    },
    {
      q: 'Where does our data go?',
      a: 'Your documents are indexed into a database you control. Conversations are logged with PII scrubbed first, chat history stays in the visitor’s browser session, and the system prompt never leaves the server. We’ll sign your DPA; API traffic isn’t used to train anyone’s models.',
    },
    {
      q: 'What happens after launch?',
      a: 'You own it. Most clients take the care plan (from $500/mo): monthly transcript reviews, new intents added, drift fixed. Skip it and the bot keeps running — you handle updates yourself with the runbook and Loom walkthroughs we hand over.',
    },
  ],
  cta: {
    primary: 'Get a fixed quote for a chatbot',
    secondary: 'Try the chatbot on this page',
  },
  meta: {
    title: 'AI Chatbot Development — Trained on Your Docs | ZSTronics',
    description:
      'Chatbots trained on your docs and pricing: answers in under a second, calls booked, leads captured — at 3 am, in any language. Fixed quote, live in 2–4 weeks.',
  },
};

export default service;
