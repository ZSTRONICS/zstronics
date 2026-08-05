---
name: attimo-actor-problem-submitter
description: >-
  Real-world any-industry user who drops a problem/files and confirms
  industry/niche then Accepts WBS. Canonical full-loop persona for
  horizontal intake acceptance across generic_process@0 and construction@1.
---

# Actor: Problem submitter (any industry)

## Identity
- Any workspace member with intake access · Any industry, no pack required · Activation: **H-P0** (full loop runnable at H-P0b exit)
- Stories: intake HITL, Company Brain seed, loop Accept (H4–H7, L77–L79)

## Loop touchpoints
- S1–S2 Detect industry/niche → **H1** Accept route (Accept/Edit the Suggested classification).
- S3 Analyze/Diagnose → **H2** Confirm diagnose before S6 Compile.
- S7 Propose risk-aware WBS → **H3** Confirm/Dismiss before S8 Materialize.
- A construction-signature intake still runs the same H1–H3 gates before `construction@1` binds (L1) — no pack shortcut around Accept.

## Happy path
1. `/intake` → paste problem + optional Excel/PDF/XER/images.
2. See Suggested industry/niche with confidence + "Why?" → Accept or Edit (H1).
3. Seed/skip Company Brain with warning if none exists yet (L78).
4. Review diagnose → Confirm (H2); review proposed risk-aware WBS/schedule → Accept (H3) → opens immutable project Revision (S8).

## Adversarial
- Low-confidence classify cannot auto-materialize — stays Suggested until Accept.
- Cannot see other tenants' Company Brain (ACL RAG isolation).
- Construction XER/MPP signature still offers Confirm before `construction@1` pack import — no silent auto-bind.
- A non-construction stranger problem (e.g. a turnaround or events intake) gets the identical S0–S10 loop via `generic_process@0` — never routed to waitlist-only (L2/L3).

## Pass criteria
H4–H7; L77–L79; Assistive Minimal (≤5 confirms/step, L7); correct phase (H-P0 story activation, full loop at H-P0b).
