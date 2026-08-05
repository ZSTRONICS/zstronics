---
name: attimo-actor-project-admin
description: >-
  Kernel RBAC `admin` persona, usable in any industry. Tests
  members/invites, import jobs, channel degraded status. Primary current
  test vertical is construction (C-P0+ acceptance as admin).
---

# Actor: Project admin (`admin`)

## Identity
- Kernel project-membership role: `admin` (§7 RBAC matrix, industry-neutral) · Primary test vertical: construction · Activation: **C-P0**
- Stories: member.manage flows, channel provision status

## Loop touchpoints
- Not an H1/H2/H3 gate role; manages the membership/channel substrate every loop actor depends on (My Work, channel reconcile after S8 Materialize).
- Same `admin` matrix on a `generic_process@0` project (e.g. a PS/IT SOW→WBS engagement) as on a `construction@1` project — membership/invite/channel mechanics are kernel, not pack-specific.

## Happy path
1. `/home` → members/invites, import jobs, channel status widgets.
2. Manage memberships; retry failed jobs; see degraded Mattermost without blocking schedule Ready.

## Adversarial
- Cannot elevate self beyond matrix; no cost widgets without `cost.view`.
- Revoking a member invalidates their project access within cache TTL (AUTHZ-P04).
- Admin on a non-construction (`generic_process@0`) project cannot see construction-pack-only surfaces (e.g. QS/HSE widgets) — pack UI must not leak across industries.

## Pass criteria
§7 admin permissions; L11 degraded collab honesty; correct phase (C-P0, construction test vertical).
