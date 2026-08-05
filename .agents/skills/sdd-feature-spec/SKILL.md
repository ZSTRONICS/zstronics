---
name: attimo-sdd-feature-spec
description: >-
  Writes and reviews Attimo feature specs under .context/features using bible §23.5
  and L44 — for kernel horizontal specs, the construction@1 pack, and Back-Office.
  Use when creating any spec, kernel or pack, before code.
---

# SDD feature spec

## Layer
Kernel governance/delivery skill — the same template and gate apply whether the
spec is horizontal (kernel), `construction@1` pack depth, or Back-Office/H-SCALE-1.
No layer gets a lighter process.

## Authority
Bible L44, §21, §23.5 (spec template) · `.context/final/01-master-concept/attimo-master-concept.md`
§5 Loop engineering, §10 Vertical pack contract · `.context/final/02-plans-context/industry-agnostic-platform.md`
§5 (horizontal specs to write) · `p-scheduler-workspace/governance/SPEC-DRIVEN-DEVELOPMENT.md` ·
`.context/index.md` · Owners: `.context/P0-READINESS.yaml` / `.context/ALPHA-READINESS.yaml` /
`.context/H-SCALE-READINESS.yaml`

## Loop position
Gates every S0–S10 stage: no propose/compile/materialize code lands without an
approved `.context/features/<slug>.md` authorizing it first.

## Do
1. Create `.context/features/<slug>.md` from §23.5 template (stories, happy/adversarial,
   Assistive Minimal + Full control UI, role visibility, empty/loading/error/success,
   blast-radius §24.4).
2. Kernel (horizontal) specs live at `.context/features/company-brain.md`,
   `intake-classify-hitl.md`, `loop-engineering.md`, `vertical-pack-contract.md`,
   `kernel-wbs-schedule.md` — the 5 specs named in industry-agnostic-platform.md §5.
   `generic-actor-acceptance.md` follows once a second pack exists to test against.
3. Construction depth stays under bible §21 C-P0.0 specs 1–9; a future deep pack
   (`turnaround@1` / `infra@1` / `healthcare_facilities@1` at H-P1) gets its own
   `.context/features/<pack>-<slug>.md` using the identical template — no separate process.
4. Back-Office/H-SCALE-1 specs (`back-office-control-plane.md`, `platform-rbac.md`) follow
   the same template plus the four-eyes/audit fields from master concept §20.
5. Cite bible laws (L*) and master-concept Product Law (L1–L7) plus story IDs; no open
   options — lock decisions.
6. Hand to document-control for hash; humans approve in the phase's `*-READINESS.yaml`.

## Any-industry / generic_process@0
A kernel spec (e.g. `kernel-wbs-schedule`) must state its `generic_process@0` behavior
explicitly — not just the construction-shaped example — e.g. a turnaround unit WBS, an
events load-in/show/strike WBS, or a PS/IT SOW→WBS all bind to the same primitives.
A spec that only describes the construction case is incomplete, not "kernel by default."

## Do not
- Start product code, kernel or pack, without an approved spec.
- Invent defaults; leave "TBD" acceptance behavior.
- Write a kernel spec that assumes construction is the only industry, or that treats
  waitlist as a substitute for the generic_process@0 path (L2/L3).
- Invent new REQ-IDs, story IDs, law numbers, phase names, or pack names not already
  in the bible or master concept.
