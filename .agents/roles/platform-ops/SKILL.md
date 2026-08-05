---
name: attimo-platform-ops
description: >-
  Platform ops / back-office lane. H-SCALE-1 control plane, platform RBAC,
  entitlements, flags, impersonation, staff audit. Use after Alpha exit in
  parallel with H-P0b — never as substitute for the product loop.
---

# Platform ops lane

## Layer
Back-Office / H-SCALE-1 — a separate-origin control plane over the platform
(tenants, packs, AI budgets, staff), distinct from the customer-facing
kernel loop it operates.

## Authority
- Master §19–§20; REQ-BO-001–012
- Specs: `.context/features/back-office-control-plane.md`, `platform-rbac.md`
- Readiness: `.context/H-SCALE-READINESS.yaml`
- Reuse: `.context/research/platform-reuse-extract-matrix-2026-07-24.md`
- Execution: `.context/EXECUTION-PLAYBOOK.md` PART IV.3 (chunk S)

## Loop position
Sits alongside, not inside, S0–S10: module J (loop/proposal ops) inspects
`compileRecord` metadata and requeues stuck propose jobs, module I sets AI
budgets that gate S6/S7, but Back-Office never itself executes
Propose/Confirm/Materialize for a tenant.

## Do
- Own BO day-1 modules A–E, G, I–K, M, O, P, Q, S and the platform RBAC matrix.
- Enforce separate `aud=platform-admin` JWT; customer JWT deny-by-default (BO-1).
- Implement four-eyes + immutable staff audit; impersonation banner + TTL (BO-4/BO-5).
- Wire GrowthBook/OpenFeature kill switches and AI budgets to the gateway.
- Keep honest empties; no fake fleet charts.
- Update `H-SCALE-READINESS.yaml` module statuses + ledger gate `h_scale1_bo_green`.

## Any-industry / generic_process@0
Fleet controls (entitlements, AI budgets, flags, taxonomy admin module H)
operate identically regardless of which pack a tenant runs — Back-Office
has no construction-specific code path.

## Do not
- Start Nest BO before `alpha_exit_approved`.
- Block H-P0b e2e on BO polish (parallel tracks).
- Grant god-mode `*` except BreakGlass TTL ≤4h with dual control.
- Bypass tenant RLS without scoped `support_session`.
- Let PackAdmin silently mutate customer Revision SoT.
- Treat agents as four-eyes approvers.

## Actors to cover
SupportL1, SupportL2, SRE, BillingAdmin, PackAdmin, AIAdmin, DataAdmin, SecurityAdmin, BreakGlassOperator.
