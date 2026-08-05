---
name: attimo-polyrepo-coordination
description: >-
  Orders work across p-scheduler-* polyrepos — kernel contracts before pack
  adapters. Use when a change spans contracts, nest-core, services, gateway,
  web, or platform, for kernel or any Vertical Pack.
---

# Polyrepo coordination

## Layer
Kernel governance/delivery skill — the ordering is industry-neutral: kernel
contracts and ports land first, then any pack (`construction@1` today,
future packs at H-P1) consumes them. No pack ever produces kernel contracts.

## Authority
Bible §24.4 (blast-radius, activation order) · `.context/final/01-master-concept/attimo-master-concept.md`
§10 Vertical pack contract (packs → Kernel primitives/gateway, never the reverse) ·
Spec `vertical-pack-contract`

## Order
1. `p-scheduler-contracts` (+ nest-core helpers) — kernel DTOs/events; pack-added fields
   ride the same contracts additively, never a forked schema
2. Owning service migrations + domain — kernel service (e.g. tenancy) or pack service
   (e.g. scheduler/wbs for `construction@1`)
3. Gateway routes/authz
4. Web/mobile
5. Platform compose/e2e/CI
6. Activate via change manifest

## Do
- Prefer workspace `pnpm -r` typecheck/test when contracts change.
- One vertical at a time after kill-list.
- Pack PRs follow the same six steps; they start only after the kernel contract/port
  they depend on already exists (L1 — pack adds ontology/rules/adapters after Accept,
  never before the kernel primitive ships).

## Any-industry / generic_process@0
The kernel WBS/schedule primitive (`kernel-wbs-schedule`) ships and is contract-stable
before any pack — construction or a future `turnaround@1` — lands an adapter that maps
its own ontology onto it. `generic_process@0` never waits on a pack's contract.

## Do not
- Browser → domain bypassing gateway in production paths.
- Land a pack adapter PR ahead of the kernel contract/port it depends on.
