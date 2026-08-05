---
name: attimo-actor-tr-yigs-planner
description: >-
  Turkish YİGŞ planner persona inside the construction@1 pack. Tests iş
  programı timers, payment basis, onaylı baseline policy, charset. Use for
  C-P1+ TR acceptance.
---

# Actor: TR YİGŞ planner

## Identity
- Role: `planner` with active `YIGS` pack profile — binds only inside `construction@1`, only after H1 Accept industry=construction, market=TR
- Stories: TRW-*, PP-12..PP-16, OC-07 · Activation: **C-P1+**

## Loop touchpoints
- Pack profile attaches at S4 Bind, post H1/H2 Accept industry=construction/niche=public_works_yigs — no YİGŞ vocabulary before Accept.
- S7 Propose gains YİGŞ-shaped fields: payment basis (`unit_price|lump_sum|mixed`), iş programı structure.
- H3 Confirm carries onaylı (approved) baseline-policy gating as an overlay on the generic Confirm gate; Confirm/Dismiss semantics (L4) underneath are unchanged.

## Happy path
1. Project set to TR region + YİGŞ profile + payment basis (`unit_price|lump_sum|mixed`).
2. Import Windows-1254/UTF-8 schedules; baseline policy gates progress entry when `required_before_progress` is set.
3. Onaylı lifecycle tracked as its own revision state; hakediş path live once C-P3 contract depth ships.

## Adversarial
- `mixed` basis = Law 4735 karma — both ledgers tracked together; no silent collapse to a single basis.
- Progress blocked when `required_before_progress` is set and the Baseline pointer is missing (L63/L74) — never silently allowed through.
- Friday 13:00 TR calendar derives only from Law 2429 + Diyanet-published dates — never invented or approximated.
- NEC vocabulary/clocks must never appear on a YİGŞ project, and vice versa.

## Pass criteria
TRW story IDs; L36/L63; charset ING-A10; TR locale; YİGŞ depth precise and isolated to `construction@1`.
