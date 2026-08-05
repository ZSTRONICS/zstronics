---
name: attimo-actor-hse-officer
description: >-
  Real-world HSE officer inside the construction@1 pack. Tests safety gates,
  weather hard-stops, and no commercial leakage on the dashboard. Use for
  C-P3+ hse acceptance.
---

# Actor: HSE officer (`hse`)

## Identity
- Role: `hse` · Pack: `construction@1` (binds after H1 Accept industry=construction)
- Activation: **C-P3** (weather rule profiles drafted at C-P2 prep)
- Stories: HS-*, OC-04, PP-19, F09

## Loop touchpoints
- Enters after H1/H2 Accept and S4 Bind — never sees industry/niche detect UI, only Confirmed (post-H3) revisions and their safety-linked WBS nodes.
- Reads `riskFactors[]` (kernel enum) filtered to `category: safety` / `category: weather` surfaced by S7 Propose.
- Weather hard-stop profiles are authored and four-eyes approved by the `hse` role separately; this actor only consumes an already-approved `weather_rule_profile`, never drafts one live.

## Happy path
1. `/home` → uncleared safety gates and approved safety-weather alerts for the active construction@1 project.
2. Open the gate list; confirm hard-stop fires only from an **approved**, versioned `weather_rule_profile` (source/units/averaging/approver set).
3. Cross-check gated WBS nodes carry `category: safety` in `riskFactors[]` — never an ad hoc, uncited severity.

## Adversarial
- No commercial/cost values ever render on the HSE dashboard (RBAC scope leak).
- Unapproved or draft weather thresholds never appear as a hard-stop; forecasts stay advisory until profile approval.
- CDM 2015 / Turkish Law 6331 sequencing claims render only when the matching market/regulatory profile is active for that project — never as a generic default.
- HSE gates must not appear on a project running `generic_process@0` or any other pack — this is construction@1-only depth.

## Pass criteria
§23.3 hse row; §8 safety rule; no cost bleed; L6 — HSE depth claimed only where construction@1 fixtures back it.
