import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "business-websites",
  name: "Business Websites",
  navLabel: "Websites",
  cluster: "build-and-run",
  heroH1: "A business website that replies in 5 minutes",
  heroSub:
    "Forms feed your CRM and trigger follow-up the moment a lead lands — integrated pipelines respond 59% faster and convert 37% more leads to opportunities (Salesforce, 2025). Live in 3 weeks with booking, chat, and analytics pre-wired.",
  animation: "dogfood",
  problem: {
    heading: "Pretty, slow, and silent when a lead arrives",
    body: [
      "The average B2B lead waits 42 hours for a reply, and 38% never hear back at all — while 78% of buyers pick whichever company responds first. Most business websites are built to lose that race: the form emails an inbox, and the inbox gets checked after lunch.",
      "The typical redesign spends the whole budget on how the site looks and $0 on what happens after someone hits submit. No alert to the team, no acknowledgment to the lead, no record of which page did the work. The site is a brochure with a mail slot.",
      "Then there’s the platform tax: page builders stacked with plugins load slowly on phones, and every extra second costs you visitors who leave before the headline renders. You can’t fix what you don’t measure — and most sites measure nothing.",
    ],
  },
  build: {
    heading: "The first automation we build for you",
    items: [
      {
        title: "A fast site on a stack you own",
        body: "Static Next.js pages that load in under 2 seconds, copy written to sell with your numbers in it, code in your GitHub. No page-builder lock-in, no plugin roulette.",
        tools: ["Next.js", "Tailwind CSS", "Vercel"],
      },
      {
        title: "Forms wired into a working pipeline",
        body: "Every submit hits an n8n webhook: a row in your CRM, an alert in Slack or WhatsApp, an instant acknowledgment to the lead — with a fallback path so a lead is never lost. It’s the same pipeline our own contact form runs on.",
        tools: ["n8n", "Google Sheets", "Slack", "Resend"],
      },
      {
        title: "Booking, chat, and WhatsApp pre-wired",
        body: "Cal.com scheduling behind every call-to-action, a chat widget that answers from your docs and books calls, and WhatsApp links with per-page prefills so you know which page sent the message.",
        tools: ["Cal.com", "WhatsApp"],
      },
      {
        title: "Analytics that name the winning page",
        body: "GA4 events on every form send, call click, and WhatsApp tap — consent-mode compliant from day one. A monthly view that says which page paid for itself, in numbers you can read in 5 minutes.",
        tools: ["GA4", "Google Tag Manager"],
      },
    ],
  },
  roiMath: {
    line: "2 extra qualified leads/mo × $2,500 average job × 12 = $60,000/yr — typical site build $3–8k.",
    note: "Typical for this type of automation — swap in your own ticket size and close rate.",
  },
  process: [
    {
      step: "Audit — follow one lead through",
      deliverable: "Teardown of your current site and what happens to a lead after submit, plus a fixed quote",
      week: "Week 1",
    },
    {
      step: "Blueprint — pages, copy, pipeline",
      deliverable: "Page-by-page sitemap, wireframes, and draft copy with your real numbers in it",
      week: "Week 1",
    },
    {
      step: "Build — wire it end to end",
      deliverable: "The live site: pages, pipeline, booking, chat, and analytics, tested end to end",
      week: "Weeks 2–3",
    },
    {
      step: "Evolve — tune what the data shows",
      deliverable: "Monthly report on leads by page, plus copy and conversion fixes as the data lands",
      week: "Week 4+",
    },
  ],
  faq: [
    {
      q: "What does a business website cost?",
      a: "Typically $3–8k fixed depending on page count and how much pipeline wiring you need — quoted in writing after the free audit. Ongoing cost is hosting and tool fees, usually $0–50/mo. Copywriting is included; we don’t ship lorem ipsum.",
    },
    {
      q: "How long from kickoff to launch?",
      a: "3 weeks is typical: audit and blueprint in week 1, build and wiring in weeks 2–3. If your photos and inputs are ready it can be faster; a 20-page site with custom features takes longer — the quote states the date.",
    },
    {
      q: "What’s it built on, and can we edit it ourselves?",
      a: "Next.js and Tailwind, with the code in your GitHub. Content edits live in plain files your team can change, or we add a CMS if you want an editing interface. Either way there’s no proprietary platform between you and your own site.",
    },
    {
      q: "What happens to our leads’ data?",
      a: "Form submissions are validated server-side, filtered for spam, and land in your own CRM or sheet — infrastructure that belongs to you. Traffic is encrypted, consent runs default-deny for EU visitors, and nothing is shared or sold. You own every record from day one.",
    },
    {
      q: "What happens after launch?",
      a: "30 days of included fixes, then your choice: a care plan from $500/mo covering edits, monitoring, and the monthly numbers review — or a full handover with docs. Either way the site, the pipeline, and the analytics stay yours.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for a business website",
    secondary: "See how it works",
  },
  meta: {
    title: "Business Website Design Wired for Leads | ZSTronics",
    description:
      "A business website that replies to every lead in minutes: Next.js build, forms wired to your CRM, booking and analytics included. Live in 3 weeks.",
  },
};

export default service;
