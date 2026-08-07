/**
 * ALL business facts live here — the single place to update when details
 * are confirmed. Items marked `// CONFIRM:` are placeholders and MUST be
 * verified by the founder before launch. Never invent NAP data elsewhere.
 */

export const site = {
  name: "ZSTronics",
  legalName: "ZSTronics LLC", // CONFIRM: exact registered LLC name + state
  domain: "zstronics.com", // CONFIRM: production domain
  url: "https://zstronics.com",
  tagline: "AI automation, engineered and priced in the open.",
  description:
    "ZSTronics builds AI automations for $1M–$50M businesses: n8n workflows, AI agents, chatbots, voice agents, Company Brain knowledge systems, and finance automation — fixed prices published, first automation live in 30 days.",

  email: "bills@midconstruction.com", // CONFIRM: replace with hello@zstronics.com when mailbox exists
  whatsappNumber: "15551234567", // CONFIRM: E.164 without plus, e.g. "14155551234"
  phone: null as string | null, // CONFIRM: publish only when a real line exists (affects JSON-LD)

  founder: {
    name: "The Founder", // CONFIRM: real name
    title: "Founder & Principal Engineer",
    // CONFIRM: photo asset + short video before /about goes live to ads
  },

  calUsername: null as string | null, // CONFIRM: Cal.com username → enables popup embeds + /book
  gtmId: null as string | null, // CONFIRM: GTM container ID → enables analytics (consent-gated)

  guarantee: "First automation live in 30 days — or you don’t pay.",
  methodology: ["Audit", "Blueprint", "Build", "Evolve"] as const,

  social: {
    linkedin: "https://www.linkedin.com/company/zstronics", // CONFIRM:
    github: "https://github.com/zstronics", // CONFIRM:
  },
} as const;

/** wa.me deep link with page-aware prefill (attribution baked into the text). */
export function waLink(prefill: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(prefill)}`;
}

export const defaultWaPrefill =
  "Hi ZSTronics — I’d like to talk about automating part of my business.";

/* ─── Navigation model (consumed by desktop Header/Footer + mobile shell) ─── */

export interface NavService {
  slug: string;
  label: string;
}
export interface NavCluster {
  id: "automate-operations" | "talk-to-customers" | "know-everything" | "build-and-run";
  label: string;
  services: NavService[];
}

export const serviceClusters: NavCluster[] = [
  {
    id: "automate-operations",
    label: "Automate operations",
    services: [
      { slug: "n8n-automation", label: "n8n Workflow Automation" },
      { slug: "email-automation", label: "Email Automation" },
      { slug: "sop-automation", label: "SOP Automation" },
      { slug: "finance-automation", label: "P&L & Finance Automation" },
    ],
  },
  {
    id: "talk-to-customers",
    label: "Talk to customers",
    services: [
      { slug: "chatbots", label: "AI Chatbots" },
      { slug: "voice-agents", label: "AI Voice Agents" },
      { slug: "lead-gen", label: "Lead-Gen Pipelines" },
    ],
  },
  {
    id: "know-everything",
    label: "Know everything",
    services: [
      { slug: "company-brain", label: "Company Brain" },
      { slug: "rag", label: "RAG & Document AI" },
      { slug: "ai-agents", label: "AI Agents" },
    ],
  },
  {
    id: "build-and-run",
    label: "Build & run",
    services: [
      { slug: "ai-pod", label: "AI Delivery Pod" },
      { slug: "custom-software", label: "Custom SaaS & Internal Tools" },
      { slug: "erp", label: "ERP Implementation" },
      { slug: "devops", label: "DevOps & Cloud" },
      { slug: "business-websites", label: "Business Websites" },
    ],
  },
];

export const mainNav = [
  { href: "/services", label: "Services", mega: true },
  { href: "/industries", label: "Industries" },
  { href: "/process", label: "Process" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

export const footerGroups = [
  {
    label: "Automate",
    links: [
      { href: "/services/n8n-automation", label: "n8n Workflows" },
      { href: "/services/email-automation", label: "Email Automation" },
      { href: "/services/sop-automation", label: "SOP Automation" },
      { href: "/services/finance-automation", label: "Finance Automation" },
      { href: "/services/lead-gen", label: "Lead-Gen Pipelines" },
    ],
  },
  {
    label: "Intelligence",
    links: [
      { href: "/services/company-brain", label: "Company Brain" },
      { href: "/services/rag", label: "RAG & Document AI" },
      { href: "/services/ai-agents", label: "AI Agents" },
      { href: "/services/chatbots", label: "Chatbots" },
      { href: "/services/voice-agents", label: "Voice Agents" },
    ],
  },
  {
    label: "Build",
    links: [
      { href: "/services/ai-pod", label: "AI Delivery Pod" },
      { href: "/services/custom-software", label: "Custom Software" },
      { href: "/services/erp", label: "ERP" },
      { href: "/services/devops", label: "DevOps & Cloud" },
      { href: "/services/business-websites", label: "Business Websites" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/industries", label: "Industries" },
      { href: "/process", label: "How we work" },
      { href: "/faq", label: "FAQ" },
      { href: "/pricing", label: "Pricing" },
      { href: "/work", label: "Proof" },
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    label: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
] as const;
