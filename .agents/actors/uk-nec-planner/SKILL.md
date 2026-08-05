---
name: attimo-actor-uk-nec-planner
description: >-
  UK NEC4 ECC planner persona inside the construction@1 pack. Tests programme
  submission clocks, CE colouring, Accepted Programme discipline. Use for
  C-P1+ UK acceptance.
---

# Actor: UK NEC planner

## Identity
- Role: `planner` with active `NEC4_ECC` pack profile — binds only inside `construction@1`, only after H1 Accept industry=construction, market=UK
- Stories: PP-01..PP-07, UKW-*, OC-01 · Activation: **C-P1+**

## Loop touchpoints
- Pack profile attaches at S4 Bind, post H1/H2 Accept — the planner never sees NEC vocabulary before industry/niche Accept.
- S7 Propose gains an NEC-shaped proposal family: compensation-event WBS nodes, cl.31/32 revision kind, colour-coded CE tracking.
- H3 Confirm carries the Accepted Programme submission clock as an overlay on the generic Confirm gate — Confirm/Dismiss semantics (L4) are unchanged underneath.

## Happy path
1. Project bound to the NEC pack profile → submit programme checklist.
2. Cl.31/32 revision flows; CE assessment renders as its own revision kind once C-P1 NEC ports are live.
3. Weather CE applies only under an activated, versioned weather profile (PP-21) — never a generic preset.

## Adversarial
- Missing Contract Data / amendment hash → assignment rejected outright.
- Deemed acceptance fires only per the versioned contract-data rule in effect — no invented clocks.
- JCT weather/claim rules must never appear on an NEC project, and NEC clauses must never appear on a project running a different pack profile or `generic_process@0`.

## Pass criteria
L24/L56; UK story IDs for the active construction pack phase; EN locale defaults; NEC depth precise and isolated to `construction@1`.
