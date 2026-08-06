import type { GlyphName } from "@/components/ui/Glyph";

export interface AiCapabilityItem {
  label: string;
  title: string;
  detail: string;
  icon: GlyphName;
}

export const aiToolchain: AiCapabilityItem[] = [
  {
    label: "Agent runtime",
    title: "Agentic flow orchestration",
    detail: "Multi-step agents with checkpoints, retries, and human approval gates.",
    icon: "bot",
  },
  {
    label: "Retrieval layer",
    title: "RAG with citations",
    detail: "Source-cited answers over SOPs, contracts, project docs, and CRM notes.",
    icon: "database",
  },
  {
    label: "Workflow engine",
    title: "n8n + event routing",
    detail: "Triggers from forms, inbox, CRM, ERP, and voice channels with auditable branch logic.",
    icon: "router",
  },
  {
    label: "Model strategy",
    title: "Task-specific model selection",
    detail: "Model choice by task, latency, and cost target.",
    icon: "spark",
  },
  {
    label: "Safety layer",
    title: "Guardrails + approvals",
    detail: "Policy checks, PII boundaries, confidence thresholds, and escalation paths.",
    icon: "shield",
  },
  {
    label: "Operations",
    title: "Observability and run analytics",
    detail: "Per-run logs, token and cost traces, error ratios, and SLA dashboards.",
    icon: "chart",
  },
];

export const agenticPatterns: AiCapabilityItem[] = [
  {
    label: "Pattern 01",
    title: "Lead triage agent",
    detail: "Reads inbound leads, scores intent, routes owner, and drafts first response.",
    icon: "flow",
  },
  {
    label: "Pattern 02",
    title: "Support resolution agent",
    detail: "Classifies request type, retrieves policy answers, and escalates edge cases to humans.",
    icon: "bot",
  },
  {
    label: "Pattern 03",
    title: "Finance close assistant",
    detail: "Collects ledger feeds, reconciles anomalies, and flags variance for approval.",
    icon: "stack",
  },
  {
    label: "Pattern 04",
    title: "Quote-to-workflow handoff",
    detail: "Converts approved scope into delivery tasks, owner assignments, and launch checklist steps.",
    icon: "check",
  },
];

export const industrySolutions: AiCapabilityItem[] = [
  {
    label: "Professional services",
    title: "Proposal + delivery automation",
    detail: "RFP intake, scoping drafts, kickoff packs, and client status updates.",
    icon: "briefcase",
  },
  {
    label: "Field services",
    title: "Dispatch and callback intelligence",
    detail: "Missed-call recovery, job scheduling, technician routing, and follow-up automation.",
    icon: "clock",
  },
  {
    label: "E-commerce",
    title: "Order and support co-pilot",
    detail: "Order lookups, return triage, refund approval paths, and retention messaging.",
    icon: "spark",
  },
  {
    label: "Operations-heavy SMB",
    title: "Back-office execution mesh",
    detail: "Inbox ops, data sync, approvals, and KPI reporting across CRM, accounting, and task systems.",
    icon: "router",
  },
];
