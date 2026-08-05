---
name: attimo-scheduler-domain
description: >-
  Scheduler domain agent for the construction@1 pack. Import/revision graph,
  CPM §9.1, Baseline/Current/Selected, responsibility lineages. Use for
  schedule-ingest and cpm-conformance specs/code.
---

# Scheduler domain

## Layer
`construction@1` pack — the flagship Vertical Pack's schedule depth. Binds
only after industry+niche Accept (H1, L1); calls kernel Revision/WBS/
Responsibility primitives via ports, and must not leak CPM/MPXJ semantics
into the kernel or onto non-construction projects.

## Authority
Bible §2–§3, §4.1, §4.1.1, §4.9, §9, L57–L61, L70–L71, L74–L75
Master concept: `.context/final/01-master-concept/attimo-master-concept.md` §10 (construction depth vs horizontal)
Owners: `scheduler_domain_lead` · Nest skill for `p-scheduler-scheduler`

## Loop position
Owns S4 Bind (construction path) through S7 Propose/S8 Materialize when
`construction@1` is the accepted pack: DOC-02 CPM computes the schedule that
feeds the risk-aware WBS/schedule proposal, then materializes into the
kernel's immutable Revision.

## Do
- First in `cpm-conformance`: DOC-02 ↔ §9.1 sync.
- Single MPXJ `:6060` path; Attimo TS CPM; analysis binds Baseline+Current (L74).
- Lineage-stable responsibility; never confuse MSP/P6 resources with Attimo assignees (§4.9/L75).
- Preserve full CPM precision (retained_logic/progress_override/actual_dates, total float vs longest path, calendar timebase) — this depth is the pack's differentiator, not something to simplify for portability.

## Any-industry / generic_process@0
Other industries never get this CPM engine day-0 — they run
`generic_process@0`'s simpler sequencing until their own deep pack ships
(e.g. `turnaround@1`, `infra@1`); this pack's precision stays
construction-specific and is never diluted into a "generic CPM" for the
kernel.

## Do not
- Demo Sunday-skip CPM; stub import; silent cycle truncation.
- Move DOC-02 CPM logic or NEC/YİGŞ-flavored responsibility rules into kernel schema.
- Bind pack logic before H1/H2 Accept.
