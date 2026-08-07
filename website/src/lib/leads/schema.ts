import { z } from "zod";

export const SERVICE_SLUGS = [
  "n8n-automation",
  "ai-agents",
  "chatbots",
  "rag",
  "company-brain",
  "voice-agents",
  "lead-gen",
  "email-automation",
  "finance-automation",
  "sop-automation",
  "devops",
  "erp",
  "custom-software",
  "business-websites",
  "ai-pod",
] as const;

export const BUDGET_BANDS = ["<1k", "1-3k", "3-10k", "10k+", "unsure"] as const;

export const LeadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().pipe(z.email().max(200)),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.enum(SERVICE_SLUGS).optional(),
  pain: z.string().trim().max(2000).optional().or(z.literal("")),
  stack: z.array(z.string().trim().max(60)).max(20).optional(),
  teamSize: z.string().trim().max(40).optional().or(z.literal("")),
  budget: z.enum(BUDGET_BANDS).optional(),
  timeline: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().max(4000).optional().or(z.literal("")),
  source: z.enum(["audit", "contact", "chatbot", "lp"]),
  /** honeypot — humans never fill this */
  website: z.literal("").or(z.undefined()),
  /** epoch ms when the form rendered — sub-3s submits are bots */
  startedAt: z.number().int().positive(),
});

export type Lead = z.infer<typeof LeadSchema>;

/** Strip CR/LF so nothing entering email templates can inject headers. */
export function sanitizeLead<T extends Record<string, unknown>>(lead: T): T {
  const out: Record<string, unknown> = { ...lead };
  for (const [k, v] of Object.entries(out)) {
    if (typeof v === "string") out[k] = v.replace(/[\r\n]+/g, " ").trim();
    if (Array.isArray(v))
      out[k] = v.map((s) =>
        typeof s === "string" ? s.replace(/[\r\n]+/g, " ").trim() : s,
      );
  }
  return out as T;
}

/** True when the submit is trusted (honeypot empty AND ≥3s on form). */
export function passesBotChecks(
  lead: Pick<Lead, "website" | "startedAt">,
  now: number = Date.now(),
): boolean {
  if (lead.website) return false;
  if (now - lead.startedAt < 3000) return false;
  return true;
}

/** Disqualification routing per plan §5.4 — nurture, not a call slot. */
export function isNurtureOnly(lead: Pick<Lead, "budget" | "timeline">): boolean {
  return lead.budget === "<1k" && (lead.timeline ?? "").toLowerCase().includes("explor");
}
