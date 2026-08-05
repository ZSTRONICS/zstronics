---
name: attimo-actor-acceptance-suite
description: >-
  Orchestrates real-world actor skills against shipped code for the active
  phase — the construction@1 pack matrix (C-P0–C-P4) plus the mandatory
  generic_process@0 stranger loop. Use before phase exit or after any
  user-visible merge.
---

# Actor acceptance suite

## Authority
- Master concept `.context/final/01-master-concept/attimo-master-concept.md` — phase map, product law L1–L7
- Bible §7 RBAC, §16 stories, §23.2–§23.3, L43–L45, L74–L75
- Horizontal `.context/plans/industry-agnostic-platform.md` H4–H7 (intake/HITL/Brain/loop)
- Research: `.context/research/canvases/uk-tr-schedule-micro-stories.canvas.tsx`
- Ledger: `.context/P0-READINESS.yaml` → `actor_acceptance`

## Procedure
1. Read the phase under test — construction pack delivery order **C-P0…C-P4** (scoped to `construction@1`) or the horizontal loop gate **H-P0b** (`alpha_exit_approved`) — and list actors with `activation <= phase`.
2. For each actor, load `.agents/actors/<id>/SKILL.md` and run **Happy + Adversarial** checks.
3. Before any **H-P0b** or later phase exit, run **both** loop paths, not construction alone:
   - `construction@1` pack path: a construction-signature intake (XER/MPP or scheduling prompt) through H1 Accept → H2 diagnose → H3 Confirm → S8 Materialize.
   - `generic_process@0` stranger path: a non-construction problem statement through the identical H1/H2/H3 gates with no deep pack bound (`problem-submitter` actor) — per L2, never routed to waitlist-only.
4. Fail the suite if any actor sees:
   - a CTA for an inactive domain (L43)
   - cost/float/export beyond their matrix (§7)
   - analysis driven by Selected instead of Baseline/Current (L74)
   - another tenant/project's data (AUTHZ-P*)
   - construction-pack UI/rules on a `generic_process@0` project, or vice versa
5. Write results to `.context/research/acceptance/<phase>-<date>.md` and update `actor_acceptance.last_run` in P0-READINESS.

## Phase minimums
| Phase | Must-pass actors |
|-------|------------------|
| H-P0b (`alpha_exit_approved`) | problem-submitter — both `construction@1` signature path and `generic_process@0` stranger path |
| C-P0 | project-owner, project-admin, planner, viewer, forensic-analyst (native export), trade-subcontractor (engagement assign if C-P0.3+) |
| C-P1 | + uk-nec-planner, tr-yigs-planner, viewer PDF path |
| C-P2 | + site-lead, field-mobile, trade-subcontractor WWP |
| C-P3 | + qs-commercial, hse-officer, external-guest, owner-client packs |
| C-P4 | + executive-sponsor, ai-analyst |

## Do not
- Impersonate by stuffing roles into JWT — use real project memberships / share tokens.
- Skip adversarial cross-role tests (planner-A vs viewer-B).
- Treat a construction C-P0–C-P4 pass as sufficient for H-P0b exit — the `generic_process@0` stranger path is a separate, mandatory check (L2).
