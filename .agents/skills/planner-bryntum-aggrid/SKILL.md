---
name: attimo-planner-bryntum-aggrid
description: >-
  Bryntum Gantt + AG Grid SSRM planner workstation after OEM licenses — the
  kernel renderer for any industry's WBS/schedule. Use for C-P1 planner-gantt-grid
  only when licenses executed in P0-READINESS.
---

# Planner Bryntum + AG Grid

## Layer
Kernel UX — renders the universal `WbsNode`/`Task`/`Dependency`/Baseline-Current-Selected primitives
(L74); construction is today's heaviest consumer (CPM float, trade lookahead) but the grid/Gantt has
no construction-only columns baked in.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §10 (kernel vs pack rendering split) ·
Bible F04, L55, capacity gates · `vendor_quotes` must show licenses executed

## Loop position
Renders S7 Propose (risk-aware WBS+deps as a proposed tree/grid) and S8 Materialize output (immutable
Revision); dual-compare view binds Baseline+Current per the L74 rule shared with `web-assistive-minimal`.

## Do
- SSRM for large grids; Gantt within measured cap; over-cap → filtered slice fallback.
- Dual compare synced; PDF render C-P1 only.
- Run `capacity-benchmark` before raising caps — caps are per-dataset-shape, not construction-only.

## Any-industry / generic_process@0
A `turnaround@1` unit-based WBS, a `generic_process@0` PS/IT SOW→WBS tree, and a construction CPM
schedule all render through the same grid/Gantt columns (WBS node, dates, float/slack, responsibility);
only pack-supplied riskFactor categories or contract-clause columns vary.

## Do not
- Integrate unlicensed builds; freeze a blank full-Gantt as the only UX for over-cap projects.
- Bake construction-only columns (e.g. NEC compensation events) into the kernel grid — surface those
  via pack-supplied column config instead.
