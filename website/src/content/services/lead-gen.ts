import type { ServiceContent } from './types';

const service: ServiceContent = {
  slug: 'lead-gen',
  name: 'Lead-Gen Pipelines',
  navLabel: 'Lead Gen',
  cluster: 'talk-to-customers',
  heroH1: 'Every lead gets a reply in 60 seconds',
  heroSub:
    'Leads contacted within 5 minutes are 21× more likely to qualify — and 78% of buyers pick whoever responds first. We wire capture, enrichment, scoring, routing, and the first reply into one pipeline, so a slow response is structurally impossible.',
  animation: 'funnel',
  problem: {
    heading: 'The average B2B lead waits 42 hours for a reply',
    body: [
      'The average B2B lead waits 42 hours for a first reply, and 38% never hear back at all. The numbers on the other side are just as stark: a lead contacted within 5 minutes is 21× more likely to qualify, and 78% of buyers choose the company that responds first. Response time isn’t one factor — it’s the multiplier on everything you spend upstream.',
      'The gap isn’t laziness — it’s plumbing. Leads land in five places: the website form, a Meta lead ad, a chat transcript, an inbound email, a phone message. Someone copies them into the CRM when they get a minute, assigns them when someone notices, follows up when memory allows. Every hand-off adds hours, and hours kill deals.',
      'So the same ad budget produces fewer meetings every month, and nobody can say where the leak is because nothing is time-stamped. The fix is structural, not motivational: a pipeline where capture, enrichment, scoring, routing, and the first reply all happen in the first 60 seconds — automatically, with every step logged.',
    ],
  },
  build: {
    heading: 'What we build — one pipeline from click to booked call',
    items: [
      {
        title: 'One intake for every lead source',
        body:
          'Website forms, Meta and Google lead ads, chatbot transcripts, and inbound email all land in one n8n pipeline within seconds, each tagged with its source. Nothing sits in a mailbox waiting for a human to notice it.',
        tools: ['n8n', 'Meta Lead Ads', 'Google Ads', 'HubSpot'],
      },
      {
        title: 'Enrichment and scoring before a human touches it',
        body:
          'Company size, industry, and role get appended automatically; your scoring rules mark each lead hot, warm, or nurture. Reps open a lead already knowing who it is and why it matters — no googling the domain first.',
        tools: ['Clay', 'Claude', 'HubSpot'],
      },
      {
        title: 'First reply in under 60 seconds, every time',
        body:
          'Hot leads get a personalized email or SMS in under a minute, and the assigned rep gets a Slack alert with a one-click claim. Round-robin routing means no lead sits unowned — the 5-minute window is never missed.',
        tools: ['Resend', 'Twilio', 'Slack'],
      },
      {
        title: 'Follow-up that fires on behavior, not memory',
        body:
          'No reply in 2 days? The pipeline follows up. Meeting booked? Sequences stop. Every touch is logged in the CRM with a timestamp, so you measure speed-to-lead instead of guessing at it.',
        tools: ['HubSpot', 'n8n', 'Cal.com'],
      },
    ],
  },
  roiMath: {
    line: '60 leads/mo × 1 extra close from a 5-minute reply × $2,000 avg deal = $24,000/yr — typical build $3–8k',
    note: 'Typical for this type of automation — the free audit time-stamps your actual response gap, source by source.',
  },
  process: [
    {
      step: 'Audit',
      deliverable:
        'Lead-flow map with your measured response time per source — most owners have never seen this number, and it’s rarely under an hour',
      week: 'Week 1',
    },
    {
      step: 'Blueprint',
      deliverable:
        'Pipeline diagram — capture, enrich, score, route, reply — plus the scoring rules and first-reply copy, signed off before we build',
      week: 'Week 2',
    },
    {
      step: 'Build',
      deliverable:
        'The pipeline live: every source wired in, first replies out in under 60 seconds, every step logged in your CRM',
      week: 'Weeks 3–4',
    },
    {
      step: 'Evolve',
      deliverable:
        'Monthly speed-to-lead report: reply times, conversion by source, and scoring tuned against the deals that actually closed',
      week: 'Week 5+',
    },
  ],
  faq: [
    {
      q: 'What does a lead-gen pipeline cost?',
      a: '$3–8k fixed depending on how many sources and tools we wire in, quoted in writing after a free audit. Ongoing cost is tool fees only, typically $40–180/mo. No percentage of ad spend, no retainer required.',
    },
    {
      q: 'How long before leads get instant replies?',
      a: 'The first source — usually your website form — is replying in under 60 seconds by end of week 3. The full pipeline (ads, chat, email, scoring, sequences) is live in 2–4 weeks. First workflow live in 30 days or you don’t pay.',
    },
    {
      q: 'Does it work with our CRM and ad accounts?',
      a: 'We build on what you have: HubSpot, Salesforce, or Pipedrive on the CRM side, Meta and Google lead forms on the ad side, n8n as the wiring. No CRM yet? We’ll set one up — and leads log to a shared sheet from day one either way.',
    },
    {
      q: 'Where does lead data live, and is this compliant?',
      a: 'In your CRM and your accounts — we build in your workspace, not ours. Consent language on forms, suppression lists honored, unsubscribe wired into every sequence, and enrichment limited to business data (company, role, size). CAN-SPAM and GDPR are handled as part of the build.',
    },
    {
      q: 'What happens after launch?',
      a: 'You get a dashboard showing reply time per source, and the pipeline alerts us both if a step ever fails — automations that fail loudly, not silently. The care plan (from $500/mo) covers monitoring and tuning; without it, you run it with the runbook and Loom walkthroughs we hand over.',
    },
  ],
  cta: {
    primary: 'Get a fixed quote for a lead-gen pipeline',
    secondary: 'See how it works',
  },
  meta: {
    title: 'Lead-Gen Pipelines — Reply in Under 60 Seconds | ZSTronics',
    description:
      'Leads contacted in 5 minutes qualify 21× more often. One pipeline: capture, enrich, score, route — first reply in 60 seconds. Fixed quote, live in 2–4 weeks.',
  },
};

export default service;
