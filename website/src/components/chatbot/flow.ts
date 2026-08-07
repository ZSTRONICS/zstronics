/**
 * ZS Assistant — the conversation graph.
 *
 * Scripted decision-tree bot (research/chatbot-integrations.md §1a,
 * SYNTHESIS §6.3): pure data, no React, no DOM. The widget renders
 * `bot` lines as bubbles and `replies` as quick-reply buttons; nodes
 * with an `action` trigger a side effect in the widget (open WhatsApp,
 * open the Cal.com popup, mount the inline lead form, open a page).
 *
 * Law of the graph: every path ends in one of three exits —
 * lead captured, call booked, or WhatsApp opened. No dead ends.
 * Pricing never returns a bare number without scope context.
 * Enforced by src/test/flow-engine.test.ts.
 */

import { defaultWaPrefill, serviceClusters, waLink, type NavCluster } from "@/config/site";
import { SERVICE_SLUGS } from "@/lib/leads/schema";

/* ────────────────────────────── Types ────────────────────────────── */

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
type ClusterId = NavCluster["id"];

type ServiceNodeId = `svc-${ServiceSlug}`;
type ServiceLinkId = `link-${ServiceSlug}`;
type ClusterNodeId = `cluster-${ClusterId}`;

export type NodeId =
  | "welcome"
  | "menu"
  | "services"
  | ClusterNodeId
  | ServiceNodeId
  | ServiceLinkId
  | "pricing"
  | "pricing-workflow"
  | "pricing-project"
  | "pricing-software"
  | "pricing-unsure"
  | "book"
  | "whatsapp"
  | "leadform"
  | "thanks"
  | "fallback";

export interface Reply {
  label: string;
  to: NodeId;
}

export interface FlowAction {
  kind: "whatsapp" | "book" | "leadform" | "link";
  payload?: string;
}

export interface FlowNode {
  id: NodeId;
  /** Message bubbles, rendered in order. */
  bot: string[];
  /** Quick-reply buttons. */
  replies?: Reply[];
  /** Side effect the widget performs on entering this node. */
  action?: FlowAction;
  /** Conversation may rest here (transcript stays; menu still reachable). */
  end?: boolean;
}

/** Actions that count as a conversion exit (the no-dead-end invariant). */
export const CONVERSION_ACTIONS = ["whatsapp", "book", "leadform"] as const;

/* ─────────────── Derived lookups (kept in sync with nav) ─────────────── */

const clusterOf = {} as Record<ServiceSlug, ClusterId>;
const labelOf = {} as Record<ServiceSlug, string>;
for (const cluster of serviceClusters) {
  for (const s of cluster.services) {
    clusterOf[s.slug as ServiceSlug] = cluster.id;
    labelOf[s.slug as ServiceSlug] = s.label;
  }
}

/* ──────────────── Per-service bot lines (copy law §5.3) ──────────────── */

const SERVICE_COPY: Record<ServiceSlug, string[]> = {
  "n8n-automation": [
    "Self-hosted n8n: 100,000 executions a month for the price of a VPS — no per-task fees, no Zapier enterprise bill.",
    "Every workflow ships with error handling, retries, and alerting. It fails loudly, never silently.",
  ],
  "email-automation": [
    "First response in 30 seconds, not 6 hours.",
    "AI triage reads, sorts, and drafts the reply — your team approves and hits send.",
    "6+ hours back per person, per week — typical for this type of automation.",
  ],
  "sop-automation": [
    "Your SOPs stop being PDFs nobody reads.",
    "They become checklists that execute themselves: software does steps 1–7, a human approves step 8.",
  ],
  "finance-automation": [
    "Close the books in 2 days, not 5+.",
    "A live P&L that updates itself from your bank, invoicing, and payroll feeds — built on QuickBooks or Xero.",
    "See this month’s margin today, not on the 15th of next month.",
  ],
  chatbots: [
    "Answer every visitor in under a second — at 3 am, in any language.",
    "Trained on your docs and pricing, so it books calls instead of reciting FAQs.",
    "~65% of routine questions resolved with zero staff time — typical for this type of automation.",
  ],
  "voice-agents": [
    "Small businesses miss 62% of their calls. An AI voice agent answers 100% of them.",
    "About $0.08 a minute vs $7+ per human-handled call — typical for this type of automation.",
  ],
  "lead-gen": [
    "Leads contacted within 5 minutes are 21× more likely to qualify.",
    "78% of buyers pick the first responder. Your pipeline replies in under a minute, every time.",
  ],
  "company-brain": [
    "Your team spends 1.8 hours a day hunting for information — one full day per week.",
    "A Company Brain answers in seconds, source cited.",
    "When your best operator quits, their knowledge doesn’t walk out the door.",
  ],
  rag: [
    "Answers from your documents — with citations — instead of guessing.",
    "Every answer links to the source paragraph. No made-up numbers in front of a client.",
  ],
  "ai-agents": [
    "Agents that don’t just answer — they do: update the CRM, issue the refund, chase the invoice.",
    "Human-in-the-loop by design. Exceptions escalate to a person, always.",
  ],
  "custom-software": [
    "Replace $2–5k a month of per-seat subscriptions with software you own.",
    "You get the 20% of features you use daily — none of the 80% you pay for and ignore.",
  ],
  erp: [
    "One system of record instead of six spreadsheets.",
    "Implemented in weeks on open platforms — not an 18-month rollout.",
  ],
  devops: [
    "Ship weekly instead of quarterly.",
    "A bad deploy becomes a 10-minute blip, not a weekend fire drill.",
  ],
  "business-websites": [
    "A website wired for speed-to-lead — the site is the first automation we build for you.",
    "Integrated pipelines respond 59% faster and convert 37% more — typical for this type of automation.",
  ],
  "ai-pod": [
    "One use case, one KPI agreed before any code, live on real records inside 30 days.",
    "A principal engineer plus Claude agents doing the repetitive build work — fixed quote, never hourly.",
    "Week 6 is the KPI reading and handover. Then the next use case gets scoped.",
  ],
};

const CLUSTER_COPY: Record<ClusterId, string[]> = {
  "automate-operations": [
    "The repeat-work lane: n8n workflows, email triage, SOPs that run themselves, books that close on time.",
  ],
  "talk-to-customers": [
    "Every visitor and caller answered in seconds — chat, voice, and lead follow-up.",
  ],
  "know-everything": [
    "Your documents and tribal knowledge, answering questions with sources cited.",
  ],
  "build-and-run": [
    "When off-the-shelf runs out: custom software, ERP, cloud, and websites wired for speed-to-lead.",
  ],
};

/* ───────────────────────── Node construction ───────────────────────── */

const MENU_REPLIES: Reply[] = [
  { label: "What do you build?", to: "services" },
  { label: "What does it cost?", to: "pricing" },
  { label: "Book a 15-minute call", to: "book" },
  { label: "Chat on WhatsApp", to: "whatsapp" },
  { label: "Leave my details", to: "leadform" },
];

function clusterNode(id: ClusterId): FlowNode {
  const cluster = serviceClusters.find((c) => c.id === id);
  const services = cluster ? cluster.services : [];
  return {
    id: `cluster-${id}`,
    bot: CLUSTER_COPY[id],
    replies: [
      ...services.map((s) => ({
        label: s.label,
        to: `svc-${s.slug as ServiceSlug}` as const,
      })),
      { label: "Back", to: "services" },
    ],
  };
}

function buildServiceNodes(): Record<ServiceNodeId | ServiceLinkId, FlowNode> {
  const nodes = {} as Record<ServiceNodeId | ServiceLinkId, FlowNode>;
  for (const slug of SERVICE_SLUGS) {
    const svcId: ServiceNodeId = `svc-${slug}`;
    const linkId: ServiceLinkId = `link-${slug}`;
    nodes[svcId] = {
      id: svcId,
      bot: SERVICE_COPY[slug],
      replies: [
        { label: "Get a fixed quote", to: "leadform" },
        { label: "See the full page", to: linkId },
        { label: "Back", to: `cluster-${clusterOf[slug]}` },
      ],
    };
    nodes[linkId] = {
      id: linkId,
      bot: [
        `Opening the ${labelOf[slug]} page in a new tab — scope, typical builds, and FAQ.`,
      ],
      action: { kind: "link", payload: `/services/${slug}` },
      replies: [
        { label: "Get a fixed quote", to: "leadform" },
        { label: "Book a 15-minute call", to: "book" },
        { label: "Back", to: svcId },
      ],
    };
  }
  return nodes;
}

const PRICING_EXITS: Reply[] = [
  { label: "Book a scoping call", to: "book" },
  { label: "Chat on WhatsApp", to: "whatsapp" },
  { label: "Get a tailored estimate", to: "leadform" },
];

/* ───────────────────────────── The graph ───────────────────────────── */

export const FLOW: Record<NodeId, FlowNode> = {
  /**
   * Page-aware greeting hook: the widget calls pageAwareGreeting(pathname)
   * and, when it returns lines, passes them to createInitialState() to
   * replace welcome.bot. The graph itself stays static.
   */
  welcome: {
    id: "welcome",
    bot: [
      "Hi — ZS Assistant. Deliberately scripted: instant answers, no hallucinations about your invoice.",
      "What can I point you at?",
    ],
    replies: MENU_REPLIES,
  },

  menu: {
    id: "menu",
    bot: ["What next?"],
    replies: MENU_REPLIES,
  },

  services: {
    id: "services",
    bot: ["15 services, four lanes. Which fits?"],
    replies: [
      ...serviceClusters.map((c) => ({
        label: c.label,
        to: `cluster-${c.id}` as const,
      })),
      { label: "Back", to: "menu" },
    ],
  },

  "cluster-automate-operations": clusterNode("automate-operations"),
  "cluster-talk-to-customers": clusterNode("talk-to-customers"),
  "cluster-know-everything": clusterNode("know-everything"),
  "cluster-build-and-run": clusterNode("build-and-run"),

  ...buildServiceNodes(),

  /* Pricing: never a bare number — one qualifying question, then the
     honest band with its scope drivers (SYNTHESIS §7 decision 3). */
  pricing: {
    id: "pricing",
    bot: [
      "Straight answer, with context — a number without scope would be a guess.",
      "What are you looking to automate?",
    ],
    replies: [
      { label: "One workflow", to: "pricing-workflow" },
      { label: "A multi-part build", to: "pricing-project" },
      { label: "Custom software or ERP", to: "pricing-software" },
      { label: "Not sure yet", to: "pricing-unsure" },
    ],
  },

  "pricing-workflow": {
    id: "pricing-workflow",
    bot: [
      "A single workflow — email triage, invoice chasing, scheduling — typically lands at $2k–$6k, fixed.",
      "The real driver is scope: integrations, edge cases, volume. You get a written fixed quote after a free audit, and ongoing cost is tool fees only — usually $40–$180/mo.",
    ],
    replies: PRICING_EXITS,
  },

  "pricing-project": {
    id: "pricing-project",
    bot: [
      "Multi-part builds — an agent plus workflows, a chatbot trained on your docs, a Company Brain — typically run $6k–$20k, fixed.",
      "Scope sets the price: data sources, integrations, approval steps. After launch: care plans from $500/mo, or your team runs it — your call.",
    ],
    replies: PRICING_EXITS,
  },

  "pricing-software": {
    id: "pricing-software",
    bot: [
      "Custom software and ERP implementations start at $15k.",
      "You own the code — no per-seat fees. A scoping call pins the number down in a written fixed quote.",
    ],
    replies: PRICING_EXITS,
  },

  "pricing-unsure": {
    id: "pricing-unsure",
    bot: [
      "Fair — most people start there.",
      "A 15-minute scoping call is free, and you leave with next steps either way. Prefer homework first? The paid audit is $950, credited in full to your build.",
    ],
    replies: PRICING_EXITS,
  },

  /* Conversion exits */

  book: {
    id: "book",
    bot: [
      "15 minutes with the founder — scope, honest feasibility, next steps. No pitch deck.",
      "Booked? You’ll get a confirmation email right away.",
    ],
    // Widget opens the Cal.com popup; payload is the always-works fallback page.
    action: { kind: "book", payload: "/book" },
    replies: [
      { label: "Chat on WhatsApp instead", to: "whatsapp" },
      { label: "Back to menu", to: "menu" },
    ],
  },

  whatsapp: {
    id: "whatsapp",
    bot: [
      "Opening WhatsApp — the message is pre-filled, just hit send.",
      "A human answers on business days. No bot on the other end.",
    ],
    action: { kind: "whatsapp", payload: waLink(defaultWaPrefill) },
    replies: [{ label: "Back to menu", to: "menu" }],
  },

  leadform: {
    id: "leadform",
    bot: [
      "Three quick fields: name, work email, and what’s eating your time.",
      "We reply within one business day.",
    ],
    // Widget mounts the inline lead form (source: "chatbot") and advances
    // to the first reply automatically on successful submit.
    action: { kind: "leadform", payload: "chatbot" },
    replies: [
      { label: "Details sent", to: "thanks" },
      { label: "Back to menu", to: "menu" },
    ],
  },

  thanks: {
    id: "thanks",
    bot: [
      "Got it — we reply within one business day.",
      "Want to skip the wait? Grab a call slot now.",
    ],
    end: true,
    replies: [
      { label: "Book a call now", to: "book" },
      { label: "Back to menu", to: "menu" },
    ],
  },

  /**
   * PHASE-2 LLM FALLBACK HOOK (research §1c — a config flip, not a rewrite):
   * when the Claude Haiku route ships, unmatched free text routes to
   * /api/chat (system prompt server-side only, Upstash rate-limited,
   * max_tokens capped) and this node becomes the error/offline path.
   * Until then it is the honest human handoff.
   */
  fallback: {
    id: "fallback",
    bot: [
      "I’m a scripted router — the fancy AI is the thing we build for clients, not this widget.",
      "A human can take that question, or pick a lane:",
    ],
    replies: [
      { label: "Chat on WhatsApp", to: "whatsapp" },
      { label: "Book a 15-minute call", to: "book" },
      { label: "Leave my details", to: "leadform" },
      { label: "Show the menu", to: "menu" },
    ],
  },
};

/* ───────────────────── Free-text intent resolution ───────────────────── */

export interface Intent {
  pattern: RegExp;
  to: NodeId;
}

/**
 * Ordered keyword table — first match wins. Channel intents outrank
 * service intents; WhatsApp outranks "talk"; narrow voice phrases
 * ("missed calls") outrank the generic book intent so phone-answering
 * questions reach the voice-agents node instead of the calendar.
 */
export const INTENTS: readonly Intent[] = [
  { pattern: /\bwhats\s?app\b|\bwa\.me\b/i, to: "whatsapp" },
  {
    pattern: /\bpric(?:e|es|ing|ed)\b|\bcosts?\b|\bhow much\b|\bbudget\b|\bquote\b|\brates?\b|\bexpensive\b/i,
    to: "pricing",
  },
  {
    pattern: /\bvoice\s?(?:agents?|bots?|ai)?\b|\bmissed calls?\b|\bphone calls?\b|\breceptionist\b|\bafter[-\s]?hours\b/i,
    to: "svc-voice-agents",
  },
  // Narrow finance phrases must outrank the generic book intent:
  // "close the books" / "bookkeeping" are not booking requests.
  { pattern: /\bclose the books\b|\bbookkeep\w*\b/i, to: "svc-finance-automation" },
  {
    pattern: /\bbook\w*\b|\bcalls?\b|\btalk\w*\b|\bmeet(?:ing)?s?\b|\bschedul\w*\b|\bcalendar\b|\bappointments?\b|\bdemo\b/i,
    to: "book",
  },
  { pattern: /\bchat\s?bots?\b|\blive chat\b|\bwidget\b|\bbots?\b/i, to: "svc-chatbots" },
  {
    pattern: /\bn8n\b|\bzapier\b|\bmake\.com\b|\bworkflows?\b|\bautomations?\b|\bintegrations?\b/i,
    to: "svc-n8n-automation",
  },
  { pattern: /\bemails?\b|\binbox\b|\btriage\b|\bnewsletters?\b/i, to: "svc-email-automation" },
  { pattern: /\bsops?\b|\bchecklists?\b|\bprocedures?\b|\bplaybooks?\b/i, to: "svc-sop-automation" },
  {
    pattern: /\bfinance\b|\bp&l\b|\bbookkeeping\b|\binvoic\w*\b|\bquickbooks\b|\bxero\b|\bpayroll\b|\bclose the books\b/i,
    to: "svc-finance-automation",
  },
  {
    pattern: /\blead[-\s]?gen\w*\b|\bleads?\b|\bpipelines?\b|\bcrm\b|\bhubspot\b|\bfollow[-\s]?up\b/i,
    to: "svc-lead-gen",
  },
  {
    pattern: /\bcompany brain\b|\bknowledge\s?base\b|\bknowledge\b|\bwiki\b|\bnotion\b|\bintranet\b/i,
    to: "svc-company-brain",
  },
  { pattern: /\brag\b|\bdocuments?\b|\bdocs?\b|\bcitations?\b|\bpdfs?\b/i, to: "svc-rag" },
  { pattern: /\bagents?\b|\bautonomous\b/i, to: "svc-ai-agents" },
  {
    pattern: /\bsaas\b|\bcustom (?:software|apps?)\b|\binternal tools?\b|\bportals?\b|\bdashboards?\b/i,
    to: "svc-custom-software",
  },
  { pattern: /\berp\b|\bodoo\b|\bnetsuite\b/i, to: "svc-erp" },
  {
    pattern: /\bdevops\b|\bdeploy\w*\b|\bcloud\b|\baws\b|\bazure\b|\bdocker\b|\bkubernetes\b|\binfrastructure\b/i,
    to: "svc-devops",
  },
  {
    pattern: /\bwebsites?\b|\blanding pages?\b|\bweb design\b|\bseo\b|\bsite\b/i,
    to: "svc-business-websites",
  },
  { pattern: /^(?:hi|hey|hello|yo|hola)\b/i, to: "menu" },
];

/**
 * Free-text router. First matching pattern wins; anything unmatched lands
 * on the fallback node (WhatsApp + book + leadform escape hatches).
 *
 * PHASE 2: swap the final return for the LLM route — `return "llm-fallback"`
 * handled by the widget as a POST to /api/chat (Claude Haiku, prompt-cached,
 * Upstash-rate-limited), which answers briefly and steers back into a
 * scripted node. The scripted graph above stays untouched.
 */
export function resolveIntent(text: string): NodeId {
  const t = text.trim();
  if (!t) return "fallback";
  for (const intent of INTENTS) {
    if (intent.pattern.test(t)) return intent.to;
  }
  return "fallback";
}

/* ─────────────────── Page-aware greeting (welcome hook) ─────────────────── */

/**
 * Returns replacement welcome lines for pages where a generic greeting
 * would waste the visitor's context, or null for the default greeting.
 * The widget passes the result to the engine's createInitialState().
 */
export function pageAwareGreeting(pathname: string): string[] | null {
  const m = /^\/services\/([a-z0-9-]+)/.exec(pathname);
  const slug = m?.[1];
  if (slug && (SERVICE_SLUGS as readonly string[]).includes(slug)) {
    return [
      `Reading about ${labelOf[slug as ServiceSlug]}? I can give you the short version, the price shape, or a human.`,
      "What can I point you at?",
    ];
  }
  if (pathname.startsWith("/pricing")) {
    return [
      "Checking prices? I’ll give you the honest shape — bands, what drives them, and the path to a written fixed quote.",
      "What can I point you at?",
    ];
  }
  return null;
}
