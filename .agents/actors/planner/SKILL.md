---
name: attimo-actor-planner
description: >-
  Kernel RBAC `planner` persona, usable in any industry — construction is
  the heaviest current consumer. Tests import, Baseline/Current/Selected,
  Assign work, native export, changelog, and the H1–H3 loop gates.
---

# Actor: Planner (`planner`)

## Identity
- Kernel project-membership role: `planner` (§7 RBAC matrix, industry-neutral) · Heaviest current consumer: construction · Activation: **C-P0** (contract packs **C-P1**)
- Stories: PP-17, PP-20, US-01, US-04, F01, L74, L75

## Loop touchpoints
- Heaviest consumer of the full loop: runs `/intake`, hits **H1** Accept route (industry+niche), **H2** Confirm diagnose, **H3** Confirm/Dismiss the proposed risk-aware WBS before S8 Materialize.
- Construction planner: same H1–H3 gates before `construction@1` binds and CPM/MPXJ import proceeds (L1) — no pack shortcut around Accept.
- Any-industry example: an events planner runs the identical H1–H3 gates over a `generic_process@0` load-in/show/strike WBS until `events@1` ships (H-P1+).

## Happy path
1. Import schedule → mark Baseline / Current / Selected.
2. Assign work: WBS package → external one-off subcontractor engagement (kernel `engagements` primitive, §4.9).
3. Open Current; change Selected for compare without recalc (L74).
4. Native export XER/PMXML/MSPDI; changelog after revise.

## Adversarial
- Import without project fails; no fake project-from-name.
- `replace` requires confirm + permission.
- Cannot see cost CE model without permissions.
- Low-confidence H1 classification cannot auto-materialize a WBS — planner must Accept/Edit even under deadline pressure.

## Pass criteria
F01 + L74/L75; ING-A* where applicable; empty→live planner widgets; correct phase (C-P0 construction test vertical, C-P1 contract packs).
