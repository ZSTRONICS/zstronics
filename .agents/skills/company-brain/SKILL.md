---
name: attimo-company-brain
description: >-
  Workspace Company Brain — permission-aware RAG, brand voice, process docs.
  Use when implementing Brain onboarding or loop retrieval. Extracts from
  BI-Agent-Panovia; does not run that monolith as Attimo SoT.
---

# Company Brain

## Layer
Kernel — Brain is a workspace-level primitive retrieved by every industry's loop; no pack owns it.

## Authority
`.context/plans/industry-agnostic-platform.md` H6/H11/H13, L78 · Spec `.context/features/company-brain.md` · AI grounding L67
Integration: `.context/plans/panovia-asset-integration.md` (R1)

## Loop position
S5 Brain retrieve (ACL RAG, cited) → feeds S6 Compile as the RetrievalBundle. Also seeds at workspace onboarding (M0c), independent of which industry/pack the workspace later binds.

## Extract from BI-Agent-Panovia (do not run monolith as SoT)
- `BI-Agent-Panovia/lib/chunk.ts`, `embeddings.ts`, `doc-chunks.ts`, `ingest.ts`, `dedup.ts`
- Provenance: `kb_entries` / `kb_provenance` patterns in `lib/db/schema.ts`
- Citations: `lib/archive-citations.ts`
- Brand baseline: `lib/business-profile.ts` → extend for H11 voice/glossary/forbidden claims

## Do
- Seed at workspace join; ACL on every chunk; hybrid retrieval + citations.
- Ingest only Attimo **released** documents (quarantine boundary).
- Brand glossary/voice constrain WBS naming and insights — same mechanism whether the workspace runs `construction@1` or `generic_process@0`.
- Missing Brain → pack/generic defaults + warning chip, never an invented org policy.

## Any-industry / generic_process@0
Brain is industry-neutral: a `turnaround@1` workspace retrieves prior outage XER + punch lists through the identical ACL RAG pipeline a `construction@1` workspace uses for NEC clauses — same code, different corpus. A professional-services workspace (`ps_it@1` / `generic_process@0`) seeds Brain from past SOWs and proposals, cited into new deliverable WBS the same way.

## Do not
- Cross-tenant retrieval; invent org policy from generic LLM memory.
- Adopt better-auth / Vercel QStash as Attimo production identity/queue.
- Drop Nest gateway — Brain APIs go through `p-scheduler-gateway`.
