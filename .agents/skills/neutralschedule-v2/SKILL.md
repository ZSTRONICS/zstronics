---
name: attimo-neutralschedule-v2
description: >-
  construction@1 pack DTO: NeutralSchedule v2 mapping from MPXJ ProjectFile, per-field
  provenance, capability/loss manifests. Use when mapping MPXJ output to Attimo schedule
  DTOs/exports or wiring NeutralSchedule onto kernel WBS/Task primitives.
---

# NeutralSchedule v2

## Layer
`construction@1` pack — the intermediate schedule-file DTO between the MPXJ import
adapter and the kernel's industry-neutral primitives. Not kernel code.

## Authority
Bible §3, L76 · shipped validator `p-scheduler-scheduler/src/domain/neutral-schedule-v2.ts`
+ `p-scheduler-scheduler/src/domain/neutral-schedule-v2.validate.ts` (2026-07-28,
hand-rolled — the contracts-side Zod schema is **not yet written**) ·
`.context/final/01-master-concept/attimo-master-concept.md` §10 · Owners: `scheduler_domain_lead`

## Loop position
Sits between S0/S4 (MPXJ parse) and S8 Materialize: NeutralSchedule v2 is the typed,
provenance-tagged pack DTO that the scheduler maps onto kernel primitives — `WbsNode`,
`Task`, `Dependency`, `Calendar`, `Constraint` (L76) — when an import is Ready and
persisted as a revision. It never substitutes for the kernel's `WbsProposal` schema used
in AI Propose (S7); that path runs off pack ontology, not raw MPXJ fields.

## Do
- **Shipped 2026-07-28** (`p-scheduler-scheduler` `8bc408c`/`c8880c0`): v2 exists and all
  three ingest routes validate through one pipeline. Not yet true — do not claim either:
  v2 is not the persisted shape (`scheduler.snapshots.payload` still stores
  `CanonicalSchedule`; provenance is discarded at persist, so a snapshot cannot round-trip
  to v2), and provenance is enforced per element, not per leaf field.
- Emit every schema key (§3.1–3.10); mandatory per-field provenance
  `source|converted|computed|project_config|attimo_enrichment|unavailable` — no mapper
  default may manufacture source meaning.
- Hours fields are display only; CPM and kernel Task duration use integer working
  minutes (§9.1) as the canonical timebase.
- Export: publish a capability matrix + loss manifest — never claim "100% lossless."
- Map §3.6 resources/assignments to kernel `Responsibility` only as a Suggested action
  (L75) — schedule-file resources are not Attimo users/teams until accepted.
- Keep this DTO construction-precise: full §3 field list, activity-identity/lineage
  rules (§3.10), and baseline-gap handling (§3.8) stay exact — do not collapse them into
  a generic "task list" shape.

## Any-industry / generic_process@0
Kernel `WbsNode`/`Task`/`Dependency`/`Calendar`/`Constraint` are industry-agnostic (L76);
a `generic_process@0` or `turnaround@1` project populates the same primitives directly
from an AI Propose (S7) without ever passing through NeutralSchedule — this DTO is
construction's route into those primitives, not the only route.

## Do not
- Fabricate costs/baselines or synthesize `earnedValue`/`budgetCost` before commercial
  phase writes them.
- Confuse MSP/P6 resource assignments (§3.6) with Attimo `Responsibility` (L75).
- Let kernel WBS/Task code import NeutralSchedule types directly — map at the boundary.
