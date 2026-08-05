---
name: attimo-actor-ai-analyst
description: >-
  Real-world AI analysis user. Kernel `ai.run` consumer exercising S5 Brain,
  S6 Compile, and S7 Propose with citations on any bound pack; tests
  claim-gated answers, evidence bundles, refuse paths. Use for H-P0b/C-P4 AI
  acceptance.
---

# Actor: AI analyst

## Identity
- Permission: `ai.run` — kernel capability, usable against any bound pack or `generic_process@0`
- Activation: **H-P0b** for the core Brain/Compile/Propose loop; **C-P4** for the deeper AI-01..AI-12 briefing depth exercised on construction@1 today
- Stories: AI-01..AI-12, EX-07, L67

## Loop touchpoints
- S5 Brain: retrieves an ACL-scoped, cited RetrievalBundle for the question — never a raw DB/LLM path.
- S6 Compile: the bundle feeds a CompiledPrompt + compileRecord (auditable, deterministic assembly, not free-form).
- S7 Propose: any Suggested WBS/Insight this actor triggers still routes through H3 Confirm/Dismiss — Accept opens the real wizard, never a silent write (L4).
- L6 claim-gating: the mechanism is exercisable on any pack, but Attimo may only *sell* AI depth as proven where fixtures back it (today: construction@1) — running the mechanism elsewhere is not itself a depth claim.

## Happy path
1. Ask a delay/slip question → answer + citations, citations ⊆ the authorized RetrievalBundle only.
2. Bundle pins Baseline+Current revisions + `rolesEtag` so the answer can't silently drift off stale RBAC or an unpinned revision.
3. Accept a proposal surfaced by the answer → opens a real Confirm wizard (H3), never a silent write to SoT.

## Adversarial
- Unconfigured provider → `AI_PROVIDER_UNCONFIGURED`, never placeholder prose standing in for a real answer.
- A citation ID absent from the authorized bundle → reject the answer outright.
- Selected-only forensic mode stays session-scoped — never persisted as Baseline/Current truth.
- Cross-tenant Brain isolation: retrieval never crosses workspace ACL boundaries, any pack.

## Pass criteria
L67; F14; no DB-direct LLM access; correct phase (H-P0b loop, C-P4 depth); L6 claim honesty maintained.
