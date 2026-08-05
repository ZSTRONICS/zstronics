---
name: attimo-schedule-roles-responsibility
description: >-
  construction@1 pack: Baseline/Current/Selected schedule-role pointers and trade-package
  responsibility mapped onto the kernel's generic Responsibility primitive. Use when
  implementing L74/L75 import Assign-work or My Work filters.
---

# Schedule roles + responsibility

## Layer
`construction@1` pack — trade-package/engagement semantics on top of the kernel's
industry-neutral `Responsibility` primitive (L76). Baseline/Current/Selected role
pointers are pack-specific schedule-import concepts, not kernel primitives.

## Authority
Bible L74, L75, §4.1.1, §4.9, L76 ·
`.context/final/01-master-concept/attimo-master-concept.md` §5 (Staff propose family) ·
Owners: `scheduler_domain_lead`

## Loop position
Two touchpoints. Import: every schedule import under `construction@1` requires an
explicit `baseline|current|selected` role choice (L74) before S8 Materialize marks the
revision Ready; changing Baseline/Current recomputes every dependent analysis surface,
Selected never does. Propose: S7 Propose → **Staff** family emits a
`ResponsibilityProposal` (one-off engagement on a WBS trade package) that H3 Confirm
activates onto the kernel's generic `Responsibility` primitive (L75) — trade_lead
scoping is this pack's shape for that primitive, not a kernel concept.

## Do
- Import requires exactly one of `baseline|current|selected`; recalc project-level
  analysis on Baseline/Current change only — never on Selected.
- Analysis (dashboards, DCMA/health, variance, AI briefings) always resolves from
  Baseline+Current pointers; Selected is compare/view-only, per user, per project.
- Canonical external flow: one-off engagement scoped to a WBS package → cascades to
  leaf tasks → package-scoped `trade_lead` project membership, expiring at `ends_at`.
- Keep trade-package/engagement vocabulary construction-precise (subcontractor,
  package, one_off vs standing) — this is what the kernel `Responsibility` primitive
  looks like *for this pack*, not a rename of the kernel concept.

## Any-industry / generic_process@0
Kernel `Responsibility` is industry-agnostic (L76): a `turnaround@1` project might
assign a vendor engagement to a unit/equipment WBS node instead of a trade package, and
`generic_process@0` can assign a plain user/team to any WBS node with no engagement
concept at all. Baseline/Current/Selected pointers are construction's answer to "which
revision drives analysis" — other packs may define their own pointer semantics or none.

## Do not
- Drive dashboards, DCMA aggregates, or AI evidence bundles from the Selected pointer.
- Grant project access from a bare responsibility assignment without an engagement for
  external teams — standing internal crews are the only bare-assignment exception.
- Let kernel `Responsibility` code assume trade packages or engagements exist generically.
