---
name: attimo-loop-engineering
description: >-
  Loop engineering after pack Accept — kernel vs pack PromptBundles,
  HITL materialize into immutable revisions, Learn store registry.
  Extracts HITL spine from Panovia-Bob-AI.
---

# Loop engineering

## Layer
Kernel — the S0–S10 loop is one system for every industry; packs only supply the S4 binding and pack PromptBundle slice.

## Authority
`.context/plans/industry-agnostic-platform.md` H7/H13, L79 · Spec `.context/features/loop-engineering.md` · master concept §5–§9
Research: `.context/research/loop-prompts-pack-factory-2026-07-24.md`
Integration: `.context/plans/panovia-asset-integration.md` (R2)
**Agent execution:** `.context/EXECUTION-PLAYBOOK.md` (`loop_engineering_v2`) PART I meta-loop + PART III executable stop registry H.M0–H.X · ledger `.context/EXECUTION-LEDGER.yaml`

## Canonical loop (S0–S10) — reference for all skills
`S0 Observe → S1 Detect industry → S2 Detect niche → H1 Accept route → S3 Analyze/Diagnose →
H2 Confirm diagnose → S4 Bind pack (or generic_process@0) → S5 Brain retrieve (ACL RAG, cited) →
S6 Compile (PromptCompiler → CompiledPrompt+compileRecord) → S7 Propose risk-aware WBS →
H3 Confirm/Dismiss → S8 Materialize immutable Revision → S9 Execute (later) → S10 Learn (registry-gated).`

## Extract from Panovia-Bob-AI (HITL spine — not kernel SoT)
- Propose/confirm: `Panovia-Bob-AI/services/api/src/panovia_api/proposals.py`
- Agent gate: `services/agent/src/panovia_agent/graph_lg.py` (`interrupt()`; agent has **no DB**)
- Skill packs: `pack/composer.py` + `skills/**` → Nest `PromptCompiler`
- Sequence oracle: `sequence.py` (tests only; production CPM = Attimo DOC-02)
- UX: proposal inbox + WBS tree under `apps/web`

## Prompt families (REQ-H-031)
- **Kernel** bundle: classify/clarify/errors (S1–S3) — pre-Accept OK; no pack ontology refs.
- **Pack** bundle: propose.* (S6–S7) — only after H1 pack Accept; Brain + ontology; compileRecord (REQ-H-036).

## Attimo gap to close (Bob does not do this today)
- Pack classify HITL (intake skill)
- AI **create** WBS as proposals (Bob forbids entity create — we allow Propose+Accept only)
- Materialize into **immutable kernel revisions** + L74 pointers
- `learn_store_registry` with ACCEPT_GATED | AUTO_TELEMETRY | AUTO_RANKING

## Do
- Compile pack prompts only after H1 pack Accept (S4→S6); persist compileRecord hashes.
- Propose WBS/schedule/playbook as Suggested (S7); H3 Accept writes the kernel revision (S8).
- Optimizer emits PromptBundleRevision → S10 Confirm queue only (never silent).

## Any-industry / generic_process@0
The S0–S10 loop is identical whether S4 binds `construction@1` or `generic_process@0` — only the S4 pack slice and S6 ontology refs change. A turnaround job runs the same ten stages, binding `generic_process@0` at S4 until `turnaround@1` ships (H-P1); a PS/IT engagement runs the same stages to compile an RFP into a cited deliverable WBS.

## Do not
- Free-form DB writes; skip H3 Confirm; use Bob Postgres as Attimo SoT.
- Fire pack-ontology prompts before H1 Accept; live in-product industry research.
- Claim pack-depth (L6) for uninstalled industries; unscoped rendered-prompt blobs.
