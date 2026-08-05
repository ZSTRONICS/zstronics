---
name: attimo-playwright-actor-e2e
description: >-
  Playwright (or fleet browser) e2e driven by .agents/actors personas across
  both the generic_process@0 stranger path and pack paths. Use when adding UI
  regression tests for RBAC and Assistive Minimal flows.
---

# Playwright actor e2e

## Layer
Kernel test skill — drives `.agents/actors/*` personas through the same H1/H2/H3 HITL gates whether
the actor is a `problem-submitter` on `generic_process@0` or a construction planner on `construction@1`.

## Authority
`.agents/actors/*` · `.context/final/01-master-concept/attimo-master-concept.md` §1 (L1–L7) ·
bible AUTHZ-P* · `verification-attimo`

## Loop position
Asserts H1 Route Accept, H2 Diagnose confirm, H3 Confirm/Dismiss render correctly per actor's RBAC —
including that Dismiss leaves zero SoT and Suggested chips never auto-materialize.

## Do
- One test file/suite per actor skill happy path; assert forbidden CTAs absent.
- Cover both the `generic_process@0` stranger path (any industry, no pack bound) and at least one
  bound-pack path (`construction@1`) for each RBAC-sensitive flow.
- Use real seeded memberships — never inject roles into JWT.
- Record failures against story IDs in `.context/research/acceptance/`.

## Any-industry / generic_process@0
A `problem-submitter` actor happy path (drop files → Accept industry/niche → Accept generic risk-WBS)
is a first-class suite alongside construction actor suites — it is not a lesser-priority afterthought.

## Do not
- Skip adversarial cross-role cases; test inactive/unbound domains as if live.
- Assert construction-only CTAs against a `generic_process@0` project, or vice versa.
