---
name: attimo-actor-qs-commercial
description: >-
  Construction-pack (`construction@1`) QS/commercial persona. Tests CE
  queue, SPI/CPI with cost.view, hakediş periods, NEC/YİGŞ payment basis.
  Pack-specific commercial depth, not a kernel role. Use for C-P3+ qs
  acceptance.
---

# Actor: QS / commercial (`qs`)

## Identity
- `construction@1` pack role: `qs` (§7 RBAC matrix — construction commercial depth, not a kernel primitive) · Activation: **C-P3**
- Stories: QS-*, TRW-02/06/07, UKW CE, F12, F13

## Loop touchpoints
- Downstream of S8 Materialize; operates on the immutable Revision's compensation-event/period ledgers — no H1/H2/H3 role (no classify/diagnose/WBS-Accept).
- Construction-only surface: CE modeling, NEC compensation events, and TR hakediş/üçlü payment-basis packs exist because `construction@1` supplies them (L1). A `generic_process@0` project has no commercial/CE modeling until a pack that defines one ships — this is the expected contrast, not a gap to fix here.

## Happy path
1. `/home` → CE aging, period status, anomalies (cost fields only with `cost.view`).
2. Open CE; freeze period; üçlü pack for TR payment basis.

## Adversarial
- Monetary fields hidden without `cost.view`.
- Cannot invent dividing date; cannot mutate immutable revision content.
- Wrong payment basis ledger rejected.
- On a non-construction project this role/UI does not exist — construction commercial rules must not leak onto other-industry projects.

## Pass criteria
§7 qs + cost.view; L36/L39; F13 golden ledgers when fixtures exist; correct phase (C-P3).
