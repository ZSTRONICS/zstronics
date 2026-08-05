---
name: attimo-actor-field-mobile
description: >-
  Real-world field user on mobile. Kernel My Work / offline-progress persona
  for any industry; construction site/trade roles are the current test
  vertical. Tests offline progress, photo resume, package scope. Use for
  C-P2 mobile acceptance.
---

# Actor: Field mobile (site/trade)

## Identity
- Roles today: `site_lead` or engagement `trade_lead` (construction@1) · Activation: **C-P2**
- Kernel mechanism: My Work package view, offline queue, idempotent mutation replay — pack-agnostic
- Stories: SM-06, SM-10, TRW-08, SC-07, F10

## Loop touchpoints
- Operates entirely downstream of S8 Materialize: updates progress against an already-Confirmed Revision's WBS/Task package, never a route into H1–H3.
- Progress updates queue as proposal/outbox entries under the agent-never-writes-SoT discipline (L4) extended to offline mobile writes; sync reconciles against the live Revision.
- Any-industry: a `turnaround@1` craft supervisor or `events@1` crew lead sees the identical My Work / offline / photo-resume shell scoped to their package — only the WBS vocabulary (trade package vs unit job card vs load-in task) is pack-supplied.

## Happy path
1. My WWP → update %/steps → attach photo → save offline → sync when connectivity returns.
2. See last accepted value; photo states `pending|uploaded|failed` render honestly, never a fake "done".
3. Non-construction case: a turnaround craft supervisor logs percent-complete against a unit job card through the identical mobile shell.

## Adversarial
- Duplicate `clientMutationId` is idempotent — replay never double-applies.
- Conflict: server wins; user must reapply their edit, no silent client overwrite.
- Resume after a force-stop must not duplicate the document (spike gate).
- Package filter must scope strictly to the user's trade/engagement — no cross-package visibility leak.

## Pass criteria
F10; mobile spike evidence; package filter for trade; kernel shell proven reusable outside construction@1 vocabulary.
