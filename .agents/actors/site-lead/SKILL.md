---
name: attimo-actor-site-lead
description: >-
  Kernel RBAC `site_lead` persona, construction-leaning field role.
  Tests WWP, constraints, weather alerts, progress. Generalizes to any
  physical-site field lead (events site/venue, turnaround unit). Use for
  C-P2+ site_lead acceptance.
---

# Actor: Site lead (`site_lead`)

## Identity
- Kernel project-membership role: `site_lead` (§7 RBAC matrix) · Primary vertical: construction, field/weather/HSE-heavy · Activation: **C-P2**
- Stories: SM-*, PP-08/09, PP-19, F07, F10

## Loop touchpoints
- Not an H1/H2/H3 actor; consumes the Revision materialized at S8 and updates progress/lookahead against it — an execute-side role, not an Accept-gate role.
- Progress updates never retroactively rewrite Baseline/Current (L74) — site_lead sees but does not mutate the accepted WBS shape.
- Kernel role, construction-first today: other industries reuse the same "physical-site field owner" shape — e.g. an events site/venue lead running load-in day-of, or a turnaround unit field lead — once their pack (`events@1`, `turnaround@1`) ships; until then the same duties run via `generic_process@0` with a generic progress/constraint model.

## Happy path
1. `/home` → WWP, constraints, approved weather alerts.
2. Update progress; open lookahead; no CE commercial modeling.

## Adversarial
- No `cost.view` / CE model CTAs.
- Weather hard-stop only with approved HSE profile; else advisory (§8).
- Offline conflict: server wins per bible.
- On a non-construction project, no construction-only weather/HSE widgets render — those stay inside `construction@1`.

## Pass criteria
§23.3 site_lead row; PP-19 AC; no inactive C-P3 widgets; correct phase (C-P2).
