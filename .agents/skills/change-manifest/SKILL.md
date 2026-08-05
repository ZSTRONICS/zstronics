---
name: attimo-change-manifest
description: >-
  Creates and verifies cross-repo change manifests for Attimo — kernel verticals,
  the construction@1 pack, and Back-Office/H-SCALE-1 activation, entitlement, and
  feature-flag changes. Use when a change spans multiple p-scheduler-* repos or
  needs activation/rollback.
---

# Change manifest

## Layer
Kernel governance/delivery skill — one manifest discipline for kernel loop features,
`construction@1` pack slices, and Back-Office control-plane changes. No layer
self-activates without it.

## Authority
Bible L54, §24.4 · Spec `integrity-cross-repo-change-manifest` (tracked in
`.context/P0-READINESS.yaml`) · `.context/final/01-master-concept/attimo-master-concept.md`
§20.1 BO-7 (config changes versioned, rollback first-class) and §10 Vertical pack contract

## Loop position
Gates S4 pack bind/activation and any Back-Office entitlement/flag rollout — nothing
user-visible activates until the manifest is green.

## Do
- One manifest ID listing repos/PRs, contract compatibility, migrate order, activation
  condition, rollback owner.
- Expand/migrate/contract: additive contracts → tolerant consumers → producers → activate.
- CI must verify SHAs; refuse incomplete activation.
- Pack activation (enabling/publishing a Vertical Pack — `construction@1` today, a future
  `turnaround@1`/`infra@1`/`healthcare_facilities@1` at H-P1) is an activation condition:
  the manifest carries the pack's fixture-gate result and the `pack.publish` four-eyes
  approval (PackAdmin + PlatformOwner), not just the usual code cells.
- Back-Office entitlement grants and global/per-tenant/per-pack feature-flag toggles are
  config changes (BO-7) — version them and record a rollback owner exactly like a code
  manifest; a global kill switch or plan-ceiling entitlement grant still needs its
  four-eyes approver, a flag-toggle log entry is not sufficient by itself.

## Any-industry / generic_process@0
Activating a non-construction pack (e.g. `turnaround@1` at H-P1) follows the identical
expand/migrate/contract sequence as `construction@1` did — no industry gets a shortcut
process, and no pack activates without its own fixture-gate evidence in the manifest.

## Do not
- Merge user-visible UI without listed services green.
- Skip rollback owner.
- Treat a Back-Office flag or entitlement toggle as exempt from manifest + rollback
  discipline just because no application code shipped.
- Activate a pack for a tenant without its fixture-gate evidence recorded in the manifest.
