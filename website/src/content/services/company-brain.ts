import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "company-brain",
  name: "Company Brain",
  navLabel: "Company Brain",
  cluster: "know-everything",
  heroH1: "One Company Brain instead of 5+ scattered systems",
  heroSub:
    "We wire Google Drive, Slack, Notion, and email into one searchable knowledge system that answers plain-English questions in seconds — with the source cited. The average knowledge worker spends 1.8 hours a day hunting for information; a Company Brain gives that day back every week.",
  animation: "brain",
  problem: {
    heading: "The answer exists. Nobody can find it.",
    body: [
      "The average knowledge worker spends 1.8 hours a day searching for information — 19.8% of business time. For a 10-person team at $40/hr, that’s roughly 90 hours and $3,600 a week spent hunting, re-asking, and rebuilding documents that already exist.",
      "The knowledge isn’t missing — it’s scattered. Half of employees say they can’t find the information they need to do their job, because it lives across 5+ systems: Drive folders, Slack threads, Notion pages, email chains, and the head of whoever set it up. Enterprise search finds the right result on the first try about 10% of the time; Google manages 95%.",
      "And when your best operator resigns, the sharpest version of that knowledge walks out the door with them. The new hire asks the same question in Slack, gets a shrug, and rebuilds the spreadsheet from scratch.",
    ],
  },
  build: {
    heading: "What we build",
    items: [
      {
        title: "Source connectors + sync pipeline",
        body: "n8n pipelines that ingest Google Drive, Slack, Notion, Gmail, and SharePoint into one index — incremental sync, so a doc edited at 9:00 is answerable by 9:05.",
        tools: ["n8n", "Google Drive", "Slack", "Notion"],
      },
      {
        title: "Cited answer engine",
        body: "Retrieval over a Postgres + pgvector store, with Claude writing answers constrained to what was retrieved — each one linking to the exact source paragraph. No source found means “I don’t know”, never a guess.",
        tools: ["Claude", "Postgres", "pgvector"],
      },
      {
        title: "Ask where work happens",
        body: "A Slack bot plus a browser app, so nobody has to adopt a new tool: type the question in the channel where it would have been asked anyway, get the answer with sources attached.",
        tools: ["Slack", "Next.js"],
      },
      {
        title: "Permissions + query log",
        body: "Answers respect your existing Google Workspace groups — sales can’t read HR docs through the Brain. Every query is logged, so you see what your team actually asks and which documents are missing.",
        tools: ["Google Workspace", "Postgres"],
      },
    ],
  },
  roiMath: {
    line: "1.8 hrs/day × $40/hr × 250 workdays = $18,000/yr recovered per employee — typical build $6–20k.",
    note: "The 1.8-hour figure is a published knowledge-work median, typical for this type of automation — the audit replaces it with your team’s real numbers.",
  },
  process: [
    {
      step: "Audit",
      deliverable: "Knowledge-source map: where answers live today, which sources matter most, and the 25 questions the Brain must answer on day 1",
      week: "Week 1",
    },
    {
      step: "Blueprint",
      deliverable: "Architecture diagram: connectors, index, permission model, and the pass/fail criteria you sign off before we build",
      week: "Week 2",
    },
    {
      step: "Build",
      deliverable: "Working Company Brain in Slack and the browser, answering the day-1 question set with citations",
      week: "Weeks 3-5",
    },
    {
      step: "Evolve",
      deliverable: "Monthly answer-quality report, new source connectors as your stack changes, and a review of unanswered questions",
      week: "Week 6+",
    },
  ],
  faq: [
    {
      q: "What does a Company Brain cost?",
      a: "Most builds land in the $6–20k multi-system band, depending on how many sources we connect and how complex the permissions are. You get a fixed written quote after a free audit — the price doesn’t move after we start.",
    },
    {
      q: "How long until my team can ask it questions?",
      a: "The audit takes a week, the blueprint another, and the first working version answers the day-1 question set inside 30 days. Full rollout with permissions and every source connected typically takes 5–6 weeks.",
    },
    {
      q: "Which tools can it connect to?",
      a: "Google Drive, Slack, Notion, Gmail, SharePoint, Confluence, and Dropbox are standard. Anything with an API or an export can be ingested — the audit lists your sources and flags the awkward ones (scanned PDFs, legacy wikis) before we quote.",
    },
    {
      q: "Where does our data live, and does it train AI models?",
      a: "Your documents stay in a Postgres + pgvector store on your own cloud account — we hand you the keys. Questions run through the Claude API under commercial terms, so your data isn’t used to train models. Access mirrors your existing permission groups.",
    },
    {
      q: "What happens after launch?",
      a: "You own the code, the index, and the prompts, with documentation and a Loom walkthrough. A care plan from $500/mo covers new connectors, re-indexing, and a monthly answer-quality review — or your team runs it and calls us when the stack changes.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for a Company Brain",
    secondary: "See how we build it",
  },
  meta: {
    title: "Company Brain: One Searchable Knowledge System | ZSTronics",
    description:
      "Your team spends 1.8 hours a day hunting for information. We build Company Brains that answer in seconds, source cited — wired into Slack, Drive, and Notion.",
  },
};

export default service;
