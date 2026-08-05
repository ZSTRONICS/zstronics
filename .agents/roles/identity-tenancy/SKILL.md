---
name: attimo-identity-tenancy
description: >-
  Identity/tenancy agent. Lean JWT, project memberships, teams, one-off
  external engagements, authz cache — industry-neutral across the whole
  fleet. Use for project-scoped-authorization and People/engagements.
---

# Identity / tenancy

## Layer
Kernel — tenant RLS and lean JWT serve every industry identically;
construction, `generic_process@0`, and every future pack share one authz
model.

## Authority
Bible L25, §4.7, §4.9, §7, L75 · Owners: `identity_tenancy_lead`
Master concept: `.context/final/01-master-concept/attimo-master-concept.md` §19.3 (enterprise identity gaps), §20.1 BO-1/BO-2 (platform vs tenant identity separation)

## Loop position
Underpins every stage: the gateway's project-scoped JWT/RLS decision gates
access to S0 Observe through S8 Materialize for any pack; Back-Office's
separate `aud=platform-admin` audience (owned by `platform-ops`) never
substitutes for this tenant model.

## Do
- Freeze lean `JwtClaims`; server-side project authz + short-lived internal context.
- Teams `internal|external`; **one-off engagement → WBS package** pattern — the same primitive whether the external party is a construction subcontractor, a turnaround vendor crew, or a PS/IT engagement lead.
- Engagement-origin memberships expire; package-only visibility for `trade_lead`-style responsibility roles.

## Any-industry / generic_process@0
The engagement pattern is deliberately industry-neutral in structure: bind
an external team to a WBS subtree for a bounded time, auto-expire, cascade
responsibility — a live-events vendor or an infra JV interface manager binds
through the exact same tables as a construction trade package.

## Do not
- Put roles/`projectIds` in access tokens; conflate Mattermost teams with org teams; use share grants as engagements.
- Assume construction is the only consumer of the engagement/team model when reviewing changes.
