---
name: attimo-vertical-pack
description: >-
  Vertical Pack packaging — ontology, adapters, rules, UX, fixtures. Use when
  adding construction pack wiring or a new industry pack.
---

# Vertical Pack

## Layer
Kernel contract — defines how any pack plugs into the kernel; `construction@1` is today's only reference implementation, not the contract itself.

## Authority
`.context/plans/industry-agnostic-platform.md` H1/H8/H10 · Spec `.context/features/vertical-pack-contract.md` · master concept §10 (pack contract), §11 (top-10 ranking), §13 (pack roadmap)

## Loop position
S4 Bind pack (or `generic_process@0`) — a pack supplies ontology/taxonomy/adapters/rules only from S4 onward; nothing pack-specific may fire before H1 Accept.

## Pack must ship
ontology/taxonomy, intake adapters, `implementation_key` rules, UX/stories, fixtures, actors

## Do
- Construction = existing product bible as `construction@1`, the flagship and only shipped deep pack today.
- New packs evidence-gated (L6/REQ-H-098); sales only claims fixture-backed packs (REQ-H-120).
- Packs cannot bypass kernel authz/RLS/outbox — a pack calls kernel primitives via ports, never direct DB access.
- H-P1 candidates are LOI-gated: `infra@1 | turnaround@1 | healthcare_facilities@1` — see master concept §11 for the full top-10 ranking.

## Any-industry / generic_process@0
Every industry without a shipped pack still runs the full S0–S10 loop bound to `generic_process@0` (L2) — e.g. `turnaround@1`, `events@1`, and `ps_it@1` are all pack-shaped futures that today resolve to generic risk-aware WBS + Brain, never a dead waitlist.

## Do not
- Fork the kernel per industry.
- Activate a pack without fixtures/four-eyes where its rules apply.
- Bake construction assumptions (CPM/MPXJ/NEC) into the kernel — they stay inside `construction@1`.
- Let one pack's rules leak onto a project bound to a different industry or to `generic_process@0`.
