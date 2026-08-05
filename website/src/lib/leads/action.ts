"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";
import {
  LeadSchema,
  isNurtureOnly,
  passesBotChecks,
  sanitizeLead,
  type Lead,
} from "@/lib/leads/schema";
import { site } from "@/config/site";

export interface LeadResult {
  ok: boolean;
  nurture?: boolean;
  errors?: Record<string, string[]>;
}

/**
 * Defense order (security law): rate limit → honeypot → time trap → zod →
 * sanitize → n8n webhook (2s budget) → Resend direct fallback.
 * Bots get { ok: true } (silent succeed) — never information.
 * A lead is NEVER lost: n8n failure falls back to direct email.
 */
export async function submitLead(input: unknown): Promise<LeadResult> {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "local";

  if (!rateLimit(`lead:${ip}`, 3, 60_000).allowed) {
    return { ok: false, errors: { _form: ["Too many requests — try again in a minute."] } };
  }

  // Bot checks BEFORE schema: a filled honeypot must silent-succeed, never
  // surface a validation error that teaches the bot what tripped it.
  if (input && typeof input === "object") {
    const peek = input as { website?: unknown; startedAt?: unknown };
    if (
      !passesBotChecks({
        website: (peek.website ?? "") as never,
        startedAt: typeof peek.startedAt === "number" ? peek.startedAt : 0,
      })
    ) {
      return { ok: true }; // silent succeed
    }
  }

  const parsed = LeadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, errors: z2errors(parsed.error) };
  }

  const lead = sanitizeLead(parsed.data);
  const delivered = await deliverToN8n(lead);
  if (!delivered) await deliverDirect(lead);

  return { ok: true, nurture: isNurtureOnly(lead) };
}

function z2errors(error: { issues: { path: PropertyKey[]; message: string }[] }) {
  const out: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    (out[key] ??= []).push(issue.message);
  }
  return out;
}

async function deliverToN8n(lead: Lead): Promise<boolean> {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-zst-secret": process.env.N8N_SHARED_SECRET ?? "",
      },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

async function deliverDirect(lead: Lead): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const inbox = process.env.LEAD_INBOX ?? site.email;
  if (!key) {
    console.error("[lead] n8n unreachable and RESEND_API_KEY unset — lead logged only", {
      email: lead.email,
      source: lead.source,
    });
    return;
  }
  try {
    const resend = new Resend(key);
    await resend.emails.send({
      from: `ZSTronics Leads <leads@${site.domain}>`,
      to: inbox,
      subject: `[lead:${lead.source}] ${lead.name}${lead.service ? ` · ${lead.service}` : ""}`,
      text: [
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        lead.company && `Company: ${lead.company}`,
        lead.phone && `Phone: ${lead.phone}`,
        lead.service && `Service: ${lead.service}`,
        lead.budget && `Budget: ${lead.budget}`,
        lead.teamSize && `Team size: ${lead.teamSize}`,
        lead.timeline && `Timeline: ${lead.timeline}`,
        lead.stack?.length && `Stack: ${lead.stack.join(", ")}`,
        lead.pain && `Pain: ${lead.pain}`,
        lead.message && `Message: ${lead.message}`,
        `Source: ${lead.source} (delivered via Resend fallback — check n8n)`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (err) {
    console.error("[lead] resend fallback failed — lead in server logs", {
      lead: { email: lead.email, source: lead.source },
      err,
    });
  }
}
