---
name: attimo-e2e-fleet
description: >-
  Polyrepo fleet e2e via p-scheduler-platform compose and fleet-e2e.mjs — the
  kernel's cross-service, cross-tenant happy-path net. Use when verifying
  cross-service happy paths or after kill-list.
---

# Fleet e2e

## Layer
Kernel — verifies the whole fleet (gateway, auth, projects, import, AI) boots and holds tenant
isolation regardless of which industry/pack a given tenant runs.

## Authority
`p-scheduler-platform/e2e/fleet-e2e.mjs` · platform compose · L73 ready honesty

## Loop position
Smoke-covers the loop's service boundary: auth → project → S4 Bind (pack or `generic_process@0`) →
(post-kill-list) import/materialize path as actually implemented — never a stubbed stand-in.

## Do
- Boot real local deps; assert `/ready` reflects true dependency health, not stub-success.
- Cover auth → project → (post-kill-list) import path as implemented, for whichever pack(s) are wired.
- Fail on cross-tenant leaks — this is the fleet-scale check that an `H-SCALE-1` multi-tenant rollout
  depends on, independent of any single tenant's industry.

## Any-industry / generic_process@0
The same compose/fleet harness should exercise a `generic_process@0` tenant path alongside the
construction pack path as each becomes implemented — fleet health is not construction-specific.

## Do not
- Point e2e at any stub schedule engine. (The `:5055` stub this rule used to name was
  deleted 2026-07-28, `p-scheduler-platform` `285d760`; the only MPXJ path is the real
  `:6060` engine behind compose `--profile mpxj`. Do not reintroduce a stub.)
- Ignore ready lies.
- Treat a single-pack green run as fleet-wide multi-tenant proof.
