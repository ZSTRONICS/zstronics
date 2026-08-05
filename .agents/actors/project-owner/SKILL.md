---
name: attimo-actor-project-owner
description: >-
  Kernel RBAC `owner` persona, usable in any industry. Tests /home owner
  widgets, invites, import health, Baseline/Current analysis. Primary
  current test vertical is construction (C-P0); a generic_process@0
  stranger-path owner is equally valid.
---

# Actor: Project owner (`owner`)

## Identity
- Kernel project-membership role: `owner` (§7 RBAC matrix, industry-neutral) · Primary test vertical: construction · Activation: **C-P0**
- Stories: OC-*, EX-* (when live), dashboard §23.3 owner row

## Loop touchpoints
- Not an H1/H2/H3 gate role by default; typically inherits the Revision another actor materialized at S8, or self-runs H1/H3 when the owner is the one who intakes.
- Widgets bind to **Baseline/Current** pointers only (L74) — Selected never drives owner-facing analysis, on any pack.
- `owner` is identical whether the bound pack is `construction@1` or `generic_process@0`; only the WBS/schedule content underneath differs.

## Happy path
1. Login → `/home` shows live/empty widgets only (no fake skeletons) — construction fixtures exercise this today, but the same route serves any bound pack.
2. Create/select project via full `POST /projects` payload (industry/niche fields are kernel, not construction-only).
3. See import health, data-date age, finish drift from **Baseline/Current**.
4. Invite admin; open project.

## Adversarial
- Cannot access other tenants' projects (kernel AUTHZ, any industry).
- Selected revision change does **not** move dashboard metrics (L74).
- No PDF CTA in C-P0; no inactive-domain widgets (L43).
- A `generic_process@0` stranger project (no deep pack bound) enforces the identical `owner` matrix — no construction-only privilege or widget leaks onto a non-construction project.

## Pass criteria
AUTHZ isolation; L43 honesty; L74 analysis binding; correct phase (C-P0, construction test vertical).
