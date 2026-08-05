---
name: attimo-capacity-benchmark
description: >-
  Capacity harness for import/Gantt/Mattermost topology SLOs — the kernel's
  measured-cap discipline for any dataset shape at fleet scale. Use before
  raising published caps or C-P1 planner merge.
---

# Capacity benchmark

## Layer
Kernel — caps are measured against dataset *size/shape* (node count, channel count, grid rows), not
industry; construction WBS/CPM is today's largest measured shape, but a turnaround unit WBS or a
telecom multi-site rollout would be benchmarked the same way.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §19 (scale gap inventory, H-SCALE-1) ·
Bible L55, §19 · Role: performance

## Loop position
Not a loop stage itself — it's the gate that lets `planner-bryntum-aggrid` and `mattermost-channels`
raise published caps, and it feeds the metering/cost context `H-SCALE-1` back-office needs (per-tenant
usage, quotas) once fleet scale matters.

## Do
- Versioned generators, hardware/browser profiles, p50/p95/p99 + memory/frame artifacts.
- Cap = largest size that passes; lower it if a run fails — regardless of which pack generated the
  dataset shape.

## Any-industry / generic_process@0
A telecom multi-site portfolio rollup and a construction large-activity-count programme are both just
"large WBS/grid" to this harness; benchmark generators should be able to synthesize either shape, not
only construction fixtures.

## Do not
- Market unmeasured size/scale claims, for any pack.
- Treat a construction-only benchmark run as proof of caps for a different industry's dataset shape.
