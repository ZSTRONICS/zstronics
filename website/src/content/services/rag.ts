import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "rag",
  name: "RAG & Document AI",
  navLabel: "RAG & Document AI",
  cluster: "know-everything",
  heroH1: "RAG: ask 10,000 documents, get cited answers",
  heroSub:
    "We build retrieval pipelines over your contracts, policies, and project history: ask in plain English, get the answer plus the paragraph it came from. Enterprise search gets it right on the first try about 10% of the time — retrieval with citations closes that gap on your own data.",
  animation: "brain",
  problem: {
    heading: "Search finds documents. You need answers.",
    body: [
      "Enterprise search succeeds on the first try about 10% of the time — against Google’s 95% on the open web. So your team opens 6 near-identical PDFs, skims all of them, and still isn’t sure which version of the contract is current.",
      "The obvious fix — a chatbot pointed at your files — creates a worse problem: confident wrong answers. An LLM without retrieval guardrails will invent a clause that isn’t in the contract, cite a policy that was never written, and quote a price from 2 revisions ago. For legal, finance, and compliance questions, an uncited answer is a liability, not a feature.",
      "Meanwhile the corpus keeps growing: every proposal, SOW, ticket, and policy revision adds to the pile. An index built last quarter answers last quarter’s questions.",
    ],
  },
  build: {
    heading: "What we build",
    items: [
      {
        title: "Ingestion + chunking pipeline",
        body: "Parsers for PDF, DOCX, spreadsheets, and email; document-aware chunking; embeddings written to Postgres + pgvector. n8n keeps the index in sync on a schedule, so new documents are answerable within the hour.",
        tools: ["n8n", "Postgres", "pgvector"],
      },
      {
        title: "Citation-first retrieval API",
        body: "Hybrid keyword + vector search with reranking, then Claude writes the answer constrained to the retrieved passages — every claim links back to its source paragraph. Low retrieval confidence returns “not found in your documents”, never a guess.",
        tools: ["Claude", "Postgres", "pgvector"],
      },
      {
        title: "Interfaces where questions happen",
        body: "A Slack bot, a web chat, or an endpoint inside your existing internal tool — your team asks where they already work, and every answer arrives with clickable sources.",
        tools: ["Slack", "Next.js"],
      },
      {
        title: "Eval suite + refusal guardrails",
        body: "A golden set of 25 real questions with known-correct answers, run on every change. Retrieval accuracy, refusal behavior, and per-user permissions are tested before your team ever sees an answer.",
        tools: ["Claude", "Postgres"],
      },
    ],
  },
  roiMath: {
    line: "10 document hunts/day × 12 min saved × $40/hr × 250 days = $20,000/yr recovered — typical build $6–20k.",
    note: "Search-time savings use published knowledge-work medians, typical for this type of automation — the audit replaces them with your own numbers.",
  },
  process: [
    {
      step: "Audit",
      deliverable: "Question set — the 25 questions your team actually asks — plus a corpus inventory with formats, owners, and access rules",
      week: "Week 1",
    },
    {
      step: "Blueprint",
      deliverable: "Retrieval architecture: chunking strategy, index design, permission model, and the eval criteria the build must pass",
      week: "Week 2",
    },
    {
      step: "Build",
      deliverable: "Working pipeline answering the eval set with citations, live in Slack or the browser",
      week: "Weeks 3-4",
    },
    {
      step: "Evolve",
      deliverable: "Monthly eval-score report, new document sources added, and chunking + prompt tuning as the corpus grows",
      week: "Week 5+",
    },
  ],
  faq: [
    {
      q: "What does a RAG build cost?",
      a: "A single-corpus pilot — one document set, one interface — runs $2–6k. Multi-source builds with permissions and evals land in the $6–20k band. Fixed written quote after a free audit; ongoing cost is hosting plus model usage, typically $40–180/mo.",
    },
    {
      q: "How fast can it be live?",
      a: "A pilot on one document set is typically live in 2–3 weeks; a multi-source build in 4–6. Either way, the first working version answers real questions inside 30 days.",
    },
    {
      q: "What document formats and sources can it read?",
      a: "PDF, DOCX, spreadsheets, HTML, and email out of the box; Google Drive, SharePoint, Notion, Confluence, and Zendesk as sources. Scanned PDFs need an OCR pass — we flag those in the audit so the quote already covers them.",
    },
    {
      q: "Is our data safe? Does it train models?",
      a: "The index lives in Postgres on your own cloud account, encrypted at rest. Answers run through the Claude API under commercial terms — your documents aren’t used for model training. Retrieval enforces per-user permissions, so people only get answers from documents they can already open.",
    },
    {
      q: "Who maintains the index after launch?",
      a: "Sync runs itself on an n8n schedule. You own the code, the index, and the eval set, with documentation and a walkthrough. A care plan from $500/mo covers eval reviews, new sources, and tuning — or your team takes it from the handover.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for a RAG build",
    secondary: "See how we build it",
  },
  meta: {
    title: "RAG & Document AI: Answers With Citations | ZSTronics",
    description:
      "We build RAG pipelines over your contracts, policies, and docs: plain-English questions, answers that cite the source paragraph. Fixed quote, live in 30 days.",
  },
};

export default service;
