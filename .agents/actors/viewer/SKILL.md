---
name: attimo-actor-viewer
description: >-
  Kernel RBAC `viewer` persona, usable in any industry — read-only, cannot
  Confirm. Ensures no edit/export/Accept CTAs beyond matrix. Use for C-P0+
  viewer acceptance and AUTHZ-P01.
---

# Actor: Viewer (`viewer`)

## Identity
- Kernel project-membership role: `viewer` (§7 RBAC matrix, industry-neutral) · Primary test vertical: construction · Activation: **C-P0** (PDF export **C-P1** if permitted)
- Stories: read schedule only

## Loop touchpoints
- Never hits H1/H2/H3 — no Accept, no Confirm, no Dismiss, on any pack. Viewer may *see* a Suggested proposal or the Revision another actor materialized at S8, but cannot act on either.
- Same read-only posture on a `generic_process@0` project as on `construction@1` — e.g. a client stakeholder viewing a PS/IT SOW-derived WBS gets the identical no-write shell.

## Happy path
1. `/home` read widgets; open schedule read-only.
2. C-P1: PDF only if `schedule.export_pdf` granted and route live — else no CTA.

## Adversarial
- No Import, Revise, Assign, Progress, Share, Cost CTAs.
- No Accept/Confirm/Dismiss control on any Suggested industry, diagnose, or WBS proposal — H1/H2/H3 all denied.
- Cross-project path with planner token context → 403 (AUTHZ-P02).
- Native export denied.

## Pass criteria
§7 viewer column; no hidden disabled future shells (L43); correct phase (C-P0, construction test vertical).
