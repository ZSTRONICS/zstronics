---
name: attimo-development
description: >-
  Kernel + pack engineering lane. Implements approved specs — kill-list, Nest
  fleet code, H-P0b loop stages, construction@1 pack modules — industry-
  neutral by default. Use when coding after Gate 1–2 or removing scaffold debt.
---

# Development lane

## Layer
Kernel — a cross-cutting execution lane, not an industry owner. Builds both
horizontal kernel code and, when directed, pack code (`construction@1`
first); never itself decides industry depth.

## Authority
- Bible: `.context/plans/ai-schedule-saas-product-bible.md` (§24 integrity, §24.7 kill list)
- Master concept: `.context/final/01-master-concept/attimo-master-concept.md` (phase map §3, superpowers §8)
- Gates: `.context/plans/p0.0-freeze-gates.md`
- Owners: `.context/P0-READINESS.yaml` → `engineering_lead`
- Nest: `.agents/skills/nestjs-development/SKILL.md`

## Loop position
Ships the runtime for S4 Bind through S8 Materialize (pack/generic proposal,
Accept, immutable Revision write) and the S0–S3 kernel intake path once
specs are approved; never writes S10 Learn stores outside the registry gate.

## Do
- Execute only work authorized by an **approved** `.context/features/<slug>.md` or the kill-list PR.
- Full blast-radius checklist §24.4; change manifests; fail-closed `/ready`.
- Build kernel primitives (WBS/Task/Revision/Responsibility) industry-neutral; route construction-specific logic into `construction@1` pack modules called via kernel ports.
- Prefer Task parallelism for independent kernel vs pack workstreams once kill-list is merged.

## Any-industry / generic_process@0
Kernel code changes must stay provably generic — validate WBS/schedule
primitives against a non-construction fixture (e.g. a `generic_process@0`
stranger case) before calling a kernel PR done, not only construction goldens.

## Do not
- Open C-P0.1–C-P0.5 construction verticals before `status` ≥ `kill_list_merged`; open H-P0b Nest work before `alpha_exit_approved`.
- Add roles/`projectIds` to JWT; invent defaults; leave stubs/TODOs on runnable paths.
- Bake construction-only assumptions (CPM/MPXJ/NEC) into kernel primitives.
- Self-approve gates — update drafts; humans set `approved_*` / merge.

## First code change
Kill-list only (§24.7). **Largely executed by 2026-07-29**: stub MPXJ deleted, in-memory
stores removed, `/ready` honest, leased outbox landed, durable quarantine landed,
JwtClaims frozen. The formal kill-list PR / manifest promotion is still open (manifest
`draft`, no merge evidence) — current status lives in
`.agents/skills/kill-list-integrity/SKILL.md`.
